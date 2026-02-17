import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import UserCard from '../../src/components/UserCard.vue';
import type { User } from '../../src/types';

describe('UserCard - null profile regression test', () => {
  it('should render without throwing when user.profile is null', () => {
    // This test verifies the fix for the null reference error when accessing user.profile.name
    // Before the fix: TypeError when trying to access .name on null
    // After the fix: Component renders safely with optional chaining
    const userWithNullProfile: User = {
      id: 1,
      username: 'alice',
      profile: null
    };

    // This would throw TypeError without optional chaining (?.)
    expect(() => {
      const wrapper = mount(UserCard, {
        props: { user: userWithNullProfile }
      });

      // Verify the component renders without error
      expect(wrapper.find('[data-testid="user-card"]').exists()).toBe(true);
      expect(wrapper.find('h2').text()).toBe('alice');
      
      // Verify name and email fields are empty/undefined when profile is null
      expect(wrapper.find('[data-testid="user-name"]').text()).toBe('');
      expect(wrapper.find('[data-testid="user-email"]').text()).toBe('');
    }).not.toThrow();
  });

  it('should still display profile data when profile is provided', () => {
    // Verify the fix doesn't break the normal case when profile exists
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