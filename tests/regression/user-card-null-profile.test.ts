import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import UserCard from '../../src/components/UserCard.vue';
import type { User } from '../../src/types';

describe('UserCard - Null Profile Regression Test', () => {
  it('should render without crashing when user.profile is null', () => {
    // This test verifies the fix for the null-reference bug where accessing
    // user.profile.name threw a TypeError when profile was null.
    // Before fix: Would throw "Cannot read properties of null (reading 'name')"
    // After fix: Should render safely with optional chaining
    
    const userWithNullProfile: User = {
      id: 1,
      username: 'alice',
      profile: null
    };

    // This mount would throw before the fix was applied
    const wrapper = mount(UserCard, {
      props: {
        user: userWithNullProfile
      }
    });

    // Verify the component renders successfully
    expect(wrapper.find('[data-testid="user-card"]').exists()).toBe(true);
    expect(wrapper.find('h2').text()).toBe('alice');
    
    // Verify that name and email elements exist but are empty (not throwing errors)
    expect(wrapper.find('[data-testid="user-name"]').exists()).toBe(true);
    expect(wrapper.find('[data-testid="user-email"]').exists()).toBe(true);
  });

  it('should still render profile data when profile is not null', () => {
    // Verify that the fix doesn't break normal functionality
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
