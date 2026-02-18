import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import UserCard from '../../src/components/UserCard.vue';
import type { User } from '../../src/types';

describe('UserCard - Regression Test for Null Profile', () => {
  it('should render without crashing when user.profile is null', () => {
    // This test verifies the fix for TypeError when accessing properties on null profile
    // Before fix: Would throw "Cannot read property 'name' of null"
    // After fix: Renders gracefully with optional chaining
    const userWithNullProfile: User = {
      id: 1,
      username: 'alice',
      profile: null
    };

    // This would throw TypeError before the fix was applied
    expect(() => {
      const wrapper = mount(UserCard, {
        props: {
          user: userWithNullProfile
        }
      });

      // Verify component renders
      expect(wrapper.find('[data-testid="user-card"]').exists()).toBe(true);
      
      // Verify username is displayed
      expect(wrapper.text()).toContain('alice');
      
      // Verify name and email fields exist but are empty (not crashing)
      expect(wrapper.find('[data-testid="user-name"]').exists()).toBe(true);
      expect(wrapper.find('[data-testid="user-email"]').exists()).toBe(true);
    }).not.toThrow();
  });

  it('should display profile data when profile is present', () => {
    // Verify the fix doesn't break the happy path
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