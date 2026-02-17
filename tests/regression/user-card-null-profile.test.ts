import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import UserCard from '../../src/components/UserCard.vue';
import type { User } from '../../src/types';

describe('UserCard - Regression: null profile handling', () => {
  it('should render without crashing when user.profile is null', () => {
    // This test prevents TypeError: Cannot read properties of null (reading 'name')
    // Bug occurred when user object had profile=null and template accessed user.profile.name
    const userWithNullProfile: User = {
      id: 1,
      username: 'alice',
      profile: null
    };

    // This would throw TypeError before the fix (without optional chaining)
    expect(() => {
      const wrapper = mount(UserCard, {
        props: { user: userWithNullProfile }
      });
      
      // Verify the component renders the username
      expect(wrapper.find('h2').text()).toBe('alice');
      
      // Verify profile fields are empty/undefined when profile is null
      const nameElement = wrapper.find('[data-testid="user-name"]');
      const emailElement = wrapper.find('[data-testid="user-email"]');
      
      expect(nameElement.exists()).toBe(true);
      expect(emailElement.exists()).toBe(true);
      
      // With optional chaining, these should be empty/render nothing instead of throwing
      expect(nameElement.text()).toBe('');
      expect(emailElement.text()).toBe('');
    }).not.toThrow();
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
      props: { user: userWithProfile }
    });

    expect(wrapper.find('[data-testid="user-name"]').text()).toBe('Bob Smith');
    expect(wrapper.find('[data-testid="user-email"]').text()).toBe('bob@example.com');
  });
});