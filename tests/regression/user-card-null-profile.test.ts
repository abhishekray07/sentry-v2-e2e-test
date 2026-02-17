import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import UserCard from '../../src/components/UserCard.vue';
import type { User } from '../../src/types';

describe('UserCard - Null Profile Regression Test', () => {
  it('should render without crashing when user.profile is null', () => {
    // This test verifies the fix for the null-reference bug where accessing
    // user.profile.name and user.profile.email caused a TypeError when profile was null.
    // Before the fix: would throw "Cannot read property 'name' of null"
    // After the fix: renders successfully with optional chaining (?.) operator
    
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

    // Verify component renders successfully
    expect(wrapper.find('[data-testid="user-card"]').exists()).toBe(true);
    
    // Verify username is rendered
    expect(wrapper.find('h2').text()).toBe('alice');
    
    // Verify name and email fields exist but are empty (or show undefined)
    expect(wrapper.find('[data-testid="user-name"]').exists()).toBe(true);
    expect(wrapper.find('[data-testid="user-email"]').exists()).toBe(true);
  });

  it('should still render profile data when profile is not null', () => {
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
      props: {
        user: userWithProfile
      }
    });

    expect(wrapper.find('[data-testid="user-name"]').text()).toBe('Bob Smith');
    expect(wrapper.find('[data-testid="user-email"]').text()).toBe('bob@example.com');
  });
});