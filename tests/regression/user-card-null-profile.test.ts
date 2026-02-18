import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import UserCard from '../../src/components/UserCard.vue';
import type { User } from '../../src/types';

describe('UserCard - null profile regression', () => {
  it('should render without crashing when user.profile is null', () => {
    // This test verifies the fix for null pointer exception when accessing user.profile.name
    // Before fix: Would throw TypeError: Cannot read property 'name' of null
    // After fix: Should render gracefully with optional chaining
    const userWithNullProfile: User = {
      id: 1,
      username: 'alice',
      profile: null
    };

    // Should not throw an error during mount
    expect(() => {
      mount(UserCard, {
        props: { user: userWithNullProfile }
      });
    }).not.toThrow();
  });

  it('should display empty strings when profile properties are null', () => {
    // Verifies that optional chaining returns undefined, which Vue renders as empty string
    const userWithNullProfile: User = {
      id: 1,
      username: 'alice',
      profile: null
    };

    const wrapper = mount(UserCard, {
      props: { user: userWithNullProfile }
    });

    // Username should still render
    expect(wrapper.find('h2').text()).toBe('alice');
    
    // Profile name and email should be empty (not throw error)
    expect(wrapper.find('[data-testid="user-name"]').text()).toBe('');
    expect(wrapper.find('[data-testid="user-email"]').text()).toBe('');
  });
});
