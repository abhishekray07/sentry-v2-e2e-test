import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import UserCard from '../../src/components/UserCard.vue';
import type { User } from '../../src/types';

describe('UserCard - null profile regression test', () => {
  it('should render without error when user.profile is null', () => {
    // This test verifies the fix for the null-reference bug where accessing
    // user.profile.name and user.profile.email would throw TypeError when profile is null.
    // Before fix: would throw "Cannot read properties of null (reading 'name')"
    // After fix: renders successfully with optional chaining, showing undefined values
    
    const userWithNullProfile: User = {
      id: 1,
      username: 'alice',
      profile: null
    };

    // This mount would throw TypeError before the fix was applied
    expect(() => {
      const wrapper = mount(UserCard, {
        props: {
          user: userWithNullProfile
        }
      });

      // Verify the component renders successfully
      expect(wrapper.find('[data-testid="user-card"]').exists()).toBe(true);
      expect(wrapper.find('h2').text()).toBe('alice');
      
      // Verify that name and email fields are empty/undefined but don't crash
      const nameElement = wrapper.find('[data-testid="user-name"]');
      const emailElement = wrapper.find('[data-testid="user-email"]');
      expect(nameElement.exists()).toBe(true);
      expect(emailElement.exists()).toBe(true);
    }).not.toThrow();
  });

  it('should still render profile data correctly when profile exists', () => {
    // Verify that the fix doesn't break the normal case where profile exists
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
