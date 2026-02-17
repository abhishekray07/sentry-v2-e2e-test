import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import UserCard from '../../src/components/UserCard.vue';
import type { User } from '../../src/types';

describe('UserCard - null profile regression', () => {
  it('should render without crashing when user.profile is null', () => {
    // This test verifies the fix for a TypeError that occurred when accessing
    // user.profile.name and user.profile.email on a null profile object.
    // Before the fix (without optional chaining), this would throw:
    // "TypeError: Cannot read properties of null (reading 'name')"
    const userWithNullProfile: User = {
      id: 1,
      username: 'alice',
      profile: null
    };

    // This mount call would fail before the fix was applied
    const wrapper = mount(UserCard, {
      props: {
        user: userWithNullProfile
      }
    });

    // Verify the component renders successfully
    expect(wrapper.find('[data-testid="user-card"]').exists()).toBe(true);
    expect(wrapper.find('h2').text()).toBe('alice');
    
    // Verify that name and email fields are empty/undefined when profile is null
    const nameElement = wrapper.find('[data-testid="user-name"]');
    const emailElement = wrapper.find('[data-testid="user-email"]');
    
    expect(nameElement.exists()).toBe(true);
    expect(emailElement.exists()).toBe(true);
    // With optional chaining, these should be empty rather than throwing an error
    expect(nameElement.text()).toBe('');
    expect(emailElement.text()).toBe('');
  });

  it('should still render profile data correctly when profile exists', () => {
    // Ensure the fix doesn't break the happy path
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
