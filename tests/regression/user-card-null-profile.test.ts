import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import UserCard from '../../src/components/UserCard.vue';
import type { User } from '../../src/types';

describe('UserCard - Null Profile Regression', () => {
  it('should render without error when user.profile is null', () => {
    // This test verifies the fix for: Cannot read properties of null (reading 'name')
    // Before fix: Would throw TypeError when accessing user.profile.name on null
    // After fix: Should gracefully handle null profile with optional chaining
    const userWithNullProfile: User = {
      id: 1,
      username: 'alice',
      profile: null
    };

    // Should not throw an error
    expect(() => {
      mount(UserCard, {
        props: {
          user: userWithNullProfile
        }
      });
    }).not.toThrow();
  });

  it('should display username but leave profile fields empty when profile is null', () => {
    // Verifies that the component renders correctly with null profile
    // and doesn't display "null" or "undefined" in the UI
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

    // Username should be displayed
    expect(wrapper.find('h2').text()).toBe('alice');
    
    // Profile fields should exist but be empty (not show "null" or "undefined")
    const nameElement = wrapper.find('[data-testid="user-name"]');
    const emailElement = wrapper.find('[data-testid="user-email"]');
    
    expect(nameElement.exists()).toBe(true);
    expect(emailElement.exists()).toBe(true);
    expect(nameElement.text()).toBe('');
    expect(emailElement.text()).toBe('');
  });
});
