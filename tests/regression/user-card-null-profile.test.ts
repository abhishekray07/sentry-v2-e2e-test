import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import UserCard from '../../src/components/UserCard.vue';
import type { User } from '../../src/types';

describe('UserCard - Null Profile Regression Test', () => {
  it('should render without error when user.profile is null', () => {
    // This test verifies the fix for null reference error when accessing user.profile.name/email
    // Before fix: Would throw "Cannot read properties of null (reading 'name')"
    // After fix: Should render gracefully with optional chaining
    const userWithNullProfile: User = {
      id: 1,
      username: 'alice',
      profile: null
    };

    // This should not throw an error
    expect(() => {
      const wrapper = mount(UserCard, {
        props: {
          user: userWithNullProfile
        }
      });

      // Verify the component renders
      expect(wrapper.find('[data-testid="user-card"]').exists()).toBe(true);
      
      // Verify username is displayed
      expect(wrapper.find('h2').text()).toBe('alice');
      
      // Verify name and email elements exist but are empty (undefined values)
      expect(wrapper.find('[data-testid="user-name"]').exists()).toBe(true);
      expect(wrapper.find('[data-testid="user-email"]').exists()).toBe(true);
    }).not.toThrow();
  });

  it('should still render profile data correctly when profile is not null', () => {
    // Verify the fix doesn't break the normal case where profile exists
    const userWithProfile: User = {
      id: 2,
      username: 'bob',
      profile: {
        name: 'Bob Smith',
        email: 'bob@example.com'
      }
    };

    const wrapper = mount(UserCard, {
      props: {
        user: userWithProfile
      }
    });

    expect(wrapper.find('[data-testid="user-name"]').text()).toBe('Bob Smith');
    expect(wrapper.find('[data-testid="user-email"]').text()).toBe('bob@example.com');
  });
});
