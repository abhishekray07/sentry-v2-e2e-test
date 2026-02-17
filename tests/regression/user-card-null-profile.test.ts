import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import UserCard from '../../src/components/UserCard.vue';

describe('UserCard - null profile handling', () => {
  it('should render without throwing TypeError when user.profile is null', () => {
    // This test verifies the fix for accessing user.profile.name when profile is null.
    // Before the fix (without optional chaining), this would throw:
    // TypeError: Cannot read property 'name' of null
    const userWithNullProfile = {
      id: 1,
      username: 'alice',
      profile: null
    };

    // This should not throw an error
    expect(() => {
      const wrapper = mount(UserCard, {
        props: { user: userWithNullProfile }
      });

      // Verify the component renders successfully
      expect(wrapper.find('[data-testid="user-card"]').exists()).toBe(true);
      expect(wrapper.find('h2').text()).toBe('alice');
      
      // Profile fields should be empty/undefined when profile is null
      const nameElement = wrapper.find('[data-testid="user-name"]');
      const emailElement = wrapper.find('[data-testid="user-email"]');
      expect(nameElement.exists()).toBe(true);
      expect(emailElement.exists()).toBe(true);
      expect(nameElement.text()).toBe('');
      expect(emailElement.text()).toBe('');
    }).not.toThrow();
  });

  it('should still render profile data when profile exists', () => {
    // Verify the fix doesn't break the normal case when profile exists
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
