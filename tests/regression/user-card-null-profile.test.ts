import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import UserCard from '../../src/components/UserCard.vue';
import type { User } from '../../src/types';

describe('UserCard - Null Profile Regression Test', () => {
  it('should render without crashing when user.profile is null', () => {
    // This test verifies the fix for null-reference error when accessing profile.name and profile.email
    // Before fix: TypeError when trying to read 'name' property of null
    // After fix: Component renders successfully with optional chaining
    const userWithNullProfile: User = {
      id: 1,
      username: 'alice',
      profile: null
    };

    // This mount call would throw TypeError before the fix was applied
    const wrapper = mount(UserCard, {
      props: {
        user: userWithNullProfile
      }
    });

    // Verify component rendered successfully
    expect(wrapper.find('[data-testid="user-card"]').exists()).toBe(true);
    expect(wrapper.find('h2').text()).toBe('alice');
    
    // Verify name and email fields exist but are empty when profile is null
    expect(wrapper.find('[data-testid="user-name"]').exists()).toBe(true);
    expect(wrapper.find('[data-testid="user-email"]').exists()).toBe(true);
  });

  it('should still render profile data correctly when profile is defined', () => {
    // Verify that the fix doesn't break normal operation with valid profile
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