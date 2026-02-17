import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import UserCard from '../../src/components/UserCard.vue';
import type { User } from '../../src/types';

describe('UserCard - Null Profile Regression Test', () => {
  it('should render without crashing when user.profile is null', () => {
    // This test verifies the fix for the null-reference error that occurred
    // when trying to access user.profile.name and user.profile.email
    // when profile is null. Before the fix (without optional chaining),
    // this test would throw: "TypeError: Cannot read properties of null (reading 'name')"
    
    const userWithNullProfile: User = {
      id: 1,
      username: 'alice',
      profile: null
    };

    const wrapper = mount(UserCard, {
      props: {
        user: userWithNullProfile
      }
    });

    // Component should render successfully
    expect(wrapper.find('[data-testid="user-card"]').exists()).toBe(true);
    
    // Username should still be displayed
    expect(wrapper.find('h2').text()).toBe('alice');
    
    // Name and email fields should be empty/undefined but not crash
    const nameElement = wrapper.find('[data-testid="user-name"]');
    const emailElement = wrapper.find('[data-testid="user-email"]');
    
    expect(nameElement.exists()).toBe(true);
    expect(emailElement.exists()).toBe(true);
    
    // Text should be empty when profile is null (optional chaining returns undefined)
    expect(nameElement.text()).toBe('');
    expect(emailElement.text()).toBe('');
  });

  it('should display profile data correctly when profile exists', () => {
    // Verify the fix doesn't break normal operation when profile is present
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