import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import UserCard from '../../src/components/UserCard.vue';
import type { User } from '../../src/types';

describe('UserCard - Null Profile Regression Test', () => {
  it('should render without crashing when user.profile is null', () => {
    // This test verifies the fix for null profile access in UserCard.vue
    // Before fix: TypeError when accessing user.profile.name on null profile
    // After fix: Component renders successfully using optional chaining
    const userWithNullProfile: User = {
      id: 1,
      username: 'alice',
      profile: null
    };

    // This would throw TypeError before the fix was applied
    const wrapper = mount(UserCard, {
      props: {
        user: userWithNullProfile
      }
    });

    // Verify component renders successfully
    expect(wrapper.find('[data-testid="user-card"]').exists()).toBe(true);
    
    // Verify username is displayed
    expect(wrapper.find('h2').text()).toBe('alice');
    
    // Verify name and email fields are empty (not throwing errors)
    expect(wrapper.find('[data-testid="user-name"]').text()).toBe('');
    expect(wrapper.find('[data-testid="user-email"]').text()).toBe('');
  });

  it('should still render profile data correctly when profile exists', () => {
    // Verify the fix doesn't break normal functionality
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