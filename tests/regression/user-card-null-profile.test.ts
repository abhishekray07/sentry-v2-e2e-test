import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import UserCard from '../../src/components/UserCard.vue';
import type { User } from '../../src/types';

describe('UserCard - Null Profile Regression Test', () => {
  it('should render without error when user.profile is null', () => {
    // This test verifies the fix for null reference error when accessing user.profile.name
    // Before fix: Would throw "Cannot read properties of null (reading 'name')"
    // After fix: Component renders safely with optional chaining
    const userWithNullProfile: User = {
      id: 1,
      username: 'alice',
      profile: null
    };

    expect(() => {
      const wrapper = mount(UserCard, {
        props: { user: userWithNullProfile }
      });

      // Verify component renders
      expect(wrapper.find('[data-testid="user-card"]').exists()).toBe(true);
      
      // Verify username is displayed
      expect(wrapper.find('h2').text()).toBe('alice');
      
      // Verify profile fields are empty/undefined (not causing errors)
      const nameElement = wrapper.find('[data-testid="user-name"]');
      const emailElement = wrapper.find('[data-testid="user-email"]');
      expect(nameElement.exists()).toBe(true);
      expect(emailElement.exists()).toBe(true);
      expect(nameElement.text()).toBe('');
      expect(emailElement.text()).toBe('');
    }).not.toThrow();
  });

  it('should render profile data when user.profile exists', () => {
    // Verify the component still works correctly with valid profile data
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