import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import UserCard from '../../src/components/UserCard.vue';
import type { User } from '../../src/types';

describe('UserCard - null profile regression test', () => {
  it('should render without throwing TypeError when user.profile is null', () => {
    // This test verifies the fix for null-reference bug in UserCard.vue
    // Without optional chaining (?.), accessing user.profile.name when profile is null
    // throws "TypeError: Cannot read properties of null (reading 'name')"
    const userWithNullProfile: User = {
      id: 1,
      username: 'alice',
      profile: null
    };

    // This should not throw an error
    expect(() => {
      const wrapper = mount(UserCard, {
        props: { user: userWithNullProfile }
      });

      // Verify the component renders
      expect(wrapper.find('[data-testid="user-card"]').exists()).toBe(true);
      
      // Username should still be displayed
      expect(wrapper.find('h2').text()).toBe('alice');
      
      // Name and email fields should be empty (or render nothing) instead of throwing
      const nameElement = wrapper.find('[data-testid="user-name"]');
      const emailElement = wrapper.find('[data-testid="user-email"]');
      expect(nameElement.exists()).toBe(true);
      expect(emailElement.exists()).toBe(true);
    }).not.toThrow();
  });

  it('should still render profile data when profile exists', () => {
    // Ensure the fix doesn't break the normal case
    const userWithProfile: User = {
      id: 2,
      username: 'bob',
      profile: {
        name: 'Bob Smith',
        email: 'bob@example.com'
      }
    };

    const wrapper = mount(UserCard, {
      props: { user: userWithProfile }
    });

    expect(wrapper.find('[data-testid="user-name"]').text()).toBe('Bob Smith');
    expect(wrapper.find('[data-testid="user-email"]').text()).toBe('bob@example.com');
  });
});
