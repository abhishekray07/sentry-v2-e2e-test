import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import UserCard from '../../src/components/UserCard.vue';
import type { User } from '../../src/types';

describe('UserCard - Null Profile Regression', () => {
  it('should render without crashing when user.profile is null', () => {
    // This test verifies the fix for the null-reference bug where accessing
    // user.profile.name and user.profile.email threw TypeError when profile was null.
    // Without optional chaining (?.), this test would fail with:
    // "TypeError: Cannot read properties of null (reading 'name')"
    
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

    // Component should mount successfully without throwing
    expect(wrapper.exists()).toBe(true);
    
    // Username should still be displayed
    expect(wrapper.find('h2').text()).toBe('alice');
    
    // Profile fields should be empty/undefined but not crash
    const nameElement = wrapper.find('[data-testid="user-name"]');
    const emailElement = wrapper.find('[data-testid="user-email"]');
    
    expect(nameElement.exists()).toBe(true);
    expect(emailElement.exists()).toBe(true);
    
    // Text should be empty when profile is null
    expect(nameElement.text()).toBe('');
    expect(emailElement.text()).toBe('');
  });

  it('should still display profile data when profile exists', () => {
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
