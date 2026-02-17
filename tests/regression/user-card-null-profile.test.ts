import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import UserCard from '../../src/components/UserCard.vue';

describe('UserCard - Null Profile Regression Test', () => {
  it('should render without crashing when user.profile is null', () => {
    // This test verifies the fix for null reference error when accessing user.profile.name
    // Before fix: Would throw "Cannot read properties of null (reading 'name')"
    // After fix: Should render gracefully with optional chaining
    const userWithNullProfile = {
      id: 1,
      username: 'alice',
      profile: null
    };

    // This mount call would throw before the fix was applied
    const wrapper = mount(UserCard, {
      props: {
        user: userWithNullProfile
      }
    });

    // Verify the component renders successfully
    expect(wrapper.find('[data-testid="user-card"]').exists()).toBe(true);
    expect(wrapper.find('h2').text()).toBe('alice');
    
    // Verify that name and email elements exist but are empty (not throwing errors)
    const nameElement = wrapper.find('[data-testid="user-name"]');
    const emailElement = wrapper.find('[data-testid="user-email"]');
    expect(nameElement.exists()).toBe(true);
    expect(emailElement.exists()).toBe(true);
    expect(nameElement.text()).toBe('');
    expect(emailElement.text()).toBe('');
  });

  it('should still render profile data correctly when profile exists', () => {
    // Ensure the fix doesn't break the normal case
    const userWithProfile = {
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
