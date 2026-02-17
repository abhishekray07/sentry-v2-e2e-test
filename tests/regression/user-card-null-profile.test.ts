import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import UserCard from '../../src/components/UserCard.vue';
import type { User } from '../../src/types';

describe('UserCard - null profile regression', () => {
  it('should render without throwing when user.profile is null', () => {
    // This test verifies the fix for null reference error when accessing user.profile.name
    // Before fix: Would throw "Cannot read properties of null (reading 'name')"
    // After fix: Renders gracefully with optional chaining, showing undefined values
    const userWithNullProfile: User = {
      id: 1,
      username: 'alice',
      profile: null
    };

    // Should not throw an error during mount
    expect(() => {
      mount(UserCard, {
        props: {
          user: userWithNullProfile
        }
      });
    }).not.toThrow();
  });

  it('should display empty content for name and email when profile is null', () => {
    // Verifies that optional chaining results in graceful degradation
    // rather than runtime errors
    const userWithNullProfile: User = {
      id: 1,
      username: 'alice',
      profile: null
    };

    const wrapper = mount(UserCard, {
      props: {
        user: userWithNullProfile
      }
    });

    // Username should still render
    expect(wrapper.find('h2').text()).toBe('alice');
    
    // Name and email should be empty/undefined (not throw errors)
    const nameElement = wrapper.find('[data-testid="user-name"]');
    const emailElement = wrapper.find('[data-testid="user-email"]');
    
    expect(nameElement.exists()).toBe(true);
    expect(emailElement.exists()).toBe(true);
    // Optional chaining returns undefined, which renders as empty string
    expect(nameElement.text()).toBe('');
    expect(emailElement.text()).toBe('');
  });
});
