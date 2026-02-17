import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import UserCard from '../../src/components/UserCard.vue';

describe('UserCard - null profile handling', () => {
  it('should render without error when user.profile is null', () => {
    // This test verifies the fix for null-reference error when accessing user.profile.name
    // Without optional chaining (?.), this would throw: "Cannot read property 'name' of null"
    const userWithNullProfile = {
      id: 1,
      username: 'alice',
      profile: null
    };

    // This mount should not throw an error
    expect(() => {
      const wrapper = mount(UserCard, {
        props: { user: userWithNullProfile }
      });

      // Verify the component rendered successfully
      expect(wrapper.find('[data-testid="user-card"]').exists()).toBe(true);
      expect(wrapper.find('h2').text()).toBe('alice');
      
      // Profile fields should be empty/undefined, not crash
      const nameElement = wrapper.find('[data-testid="user-name"]');
      const emailElement = wrapper.find('[data-testid="user-email"]');
      expect(nameElement.exists()).toBe(true);
      expect(emailElement.exists()).toBe(true);
    }).not.toThrow();
  });

  it('should still display profile data when profile is populated', () => {
    // Verify the fix doesn't break normal operation with valid profile
    const userWithProfile = {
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
