import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import UserCard from '../../src/components/UserCard.vue';
import type { User } from '../../src/types';

describe('UserCard - null profile regression', () => {
  it('should render without crashing when user.profile is null', () => {
    // This test verifies the fix for: Cannot read properties of null (reading 'name')
    // Before fix: Accessing user.profile.name directly throws TypeError when profile is null
    // After fix: Optional chaining (user.profile?.name) safely handles null profile
    const userWithNullProfile: User = {
      id: 1,
      username: 'testuser',
      profile: null
    };

    // This should not throw an error
    const wrapper = mount(UserCard, {
      props: {
        user: userWithNullProfile
      }
    });

    // Verify the component renders
    expect(wrapper.find('[data-testid="user-card"]').exists()).toBe(true);
    
    // Verify username is displayed
    expect(wrapper.find('h2').text()).toBe('testuser');
    
    // Verify profile fields are empty (not throwing errors)
    expect(wrapper.find('[data-testid="user-name"]').text()).toBe('');
    expect(wrapper.find('[data-testid="user-email"]').text()).toBe('');
  });

  it('should display profile data when profile exists', () => {
    // Ensure the fix doesn't break normal behavior with valid profile
    const userWithProfile: User = {
      id: 2,
      username: 'johnsmith',
      profile: {
        name: 'John Smith',
        email: 'john@example.com'
      }
    };

    const wrapper = mount(UserCard, {
      props: {
        user: userWithProfile
      }
    });

    expect(wrapper.find('[data-testid="user-name"]').text()).toBe('John Smith');
    expect(wrapper.find('[data-testid="user-email"]').text()).toBe('john@example.com');
  });
});