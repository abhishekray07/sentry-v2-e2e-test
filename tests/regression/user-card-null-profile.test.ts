import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import UserCard from '../../src/components/UserCard.vue';
import type { User } from '../../src/types';

describe('UserCard - Null Profile Regression Test', () => {
  it('should render without throwing TypeError when user profile is null', () => {
    // This test verifies the fix for null-reference bug where accessing
    // user.profile.name and user.profile.email would throw TypeError
    // when profile is null. The fix added optional chaining (?.) operators.
    const userWithNullProfile: User = {
      username: 'alice',
      profile: null
    };

    // Before fix: This would throw "Cannot read properties of null"
    // After fix: Component renders successfully with undefined values
    expect(() => {
      const wrapper = mount(UserCard, {
        props: { user: userWithNullProfile }
      });

      // Verify the component rendered
      expect(wrapper.find('[data-testid="user-card"]').exists()).toBe(true);
      
      // Verify username is displayed (not affected by null profile)
      expect(wrapper.find('h2').text()).toBe('alice');
      
      // Verify name and email elements exist but are empty (undefined renders as empty)
      expect(wrapper.find('[data-testid="user-name"]').exists()).toBe(true);
      expect(wrapper.find('[data-testid="user-email"]').exists()).toBe(true);
    }).not.toThrow();
  });

  it('should still display profile data when profile exists', () => {
    // Ensure the fix doesn't break the normal case
    const userWithProfile: User = {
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
