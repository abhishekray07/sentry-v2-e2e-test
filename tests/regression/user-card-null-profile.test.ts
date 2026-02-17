import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import UserCard from '../../src/components/UserCard.vue';

describe('UserCard - null profile handling', () => {
  it('should render without errors when user.profile is null', () => {
    // Regression test for null-reference bug:
    // Previously, accessing user.profile.name would throw "Cannot read properties of null"
    // when profile is null. This test ensures optional chaining (?.) is used.
    const userWithNullProfile = {
      id: 1,
      username: 'alice',
      profile: null
    };

    // This should NOT throw an error
    expect(() => {
      const wrapper = mount(UserCard, {
        props: { user: userWithNullProfile }
      });

      // Verify the component renders
      expect(wrapper.find('[data-testid="user-card"]').exists()).toBe(true);
      expect(wrapper.find('h2').text()).toBe('alice');
      
      // Name and email should be empty/undefined when profile is null
      expect(wrapper.find('[data-testid="user-name"]').text()).toBe('');
      expect(wrapper.find('[data-testid="user-email"]').text()).toBe('');
    }).not.toThrow();
  });

  it('should render profile data when user.profile exists', () => {
    // Positive case: ensure normal functionality still works
    const userWithProfile = {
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