import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import UserCard from '../../src/components/UserCard.vue';
import type { User } from '../../src/types';

describe('UserCard - null profile handling', () => {
  it('should render without error when user.profile is null', () => {
    // Regression test: Verifies that the component can safely render when profile is null.
    // Before fix: TypeError when accessing user.profile.name on null
    // After fix: Optional chaining prevents the error
    const userWithNullProfile: User = {
      id: 1,
      username: 'alice',
      profile: null
    };

    // This should not throw an error
    expect(() => {
      const wrapper = mount(UserCard, {
        props: { user: userWithNullProfile }
      });

      // Verify the component renders and shows username
      expect(wrapper.find('[data-testid="user-card"]').exists()).toBe(true);
      expect(wrapper.find('h2').text()).toBe('alice');
      
      // Verify name and email fields exist but are empty (undefined rendered as empty)
      expect(wrapper.find('[data-testid="user-name"]').exists()).toBe(true);
      expect(wrapper.find('[data-testid="user-email"]').exists()).toBe(true);
    }).not.toThrow();
  });

  it('should render profile data when profile exists', () => {
    // Sanity check: Verify normal case still works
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
