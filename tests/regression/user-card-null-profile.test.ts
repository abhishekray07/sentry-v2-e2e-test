import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import UserCard from '../../src/components/UserCard.vue';
import type { User } from '../../src/types';

describe('UserCard - Null Profile Regression Test', () => {
  it('should render without crashing when user.profile is null', () => {
    // This test verifies the fix for the null-reference bug where accessing
    // user.profile.name and user.profile.email would throw a TypeError when
    // profile is null. The optional chaining (?.) prevents this crash.
    const userWithNullProfile: User = {
      username: 'alice',
      profile: null
    };

    // This would throw TypeError before the fix was applied
    const wrapper = mount(UserCard, {
      props: {
        user: userWithNullProfile
      }
    });

    // Verify the component renders successfully
    expect(wrapper.find('[data-testid="user-card"]').exists()).toBe(true);
    
    // Verify username is displayed
    expect(wrapper.find('h2').text()).toBe('alice');
    
    // Verify name and email elements exist but are empty (not undefined/error)
    expect(wrapper.find('[data-testid="user-name"]').exists()).toBe(true);
    expect(wrapper.find('[data-testid="user-email"]').exists()).toBe(true);
    expect(wrapper.find('[data-testid="user-name"]').text()).toBe('');
    expect(wrapper.find('[data-testid="user-email"]').text()).toBe('');
  });

  it('should still display profile data when profile is not null', () => {
    // Verify that the fix doesn't break the normal case where profile exists
    const userWithProfile: User = {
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