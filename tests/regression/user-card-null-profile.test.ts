import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import UserCard from '../../src/components/UserCard.vue';
import type { User } from '../../src/types';

describe('UserCard - Null Profile Regression Test', () => {
  it('should render without throwing TypeError when user.profile is null', () => {
    // This test prevents regression of null-reference bug where accessing
    // user.profile.name throws TypeError when profile is null.
    // Before fix: Would throw "Cannot read properties of null (reading 'name')"
    // After fix: Should render successfully with optional chaining
    
    const userWithNullProfile: User = {
      username: 'testuser',
      profile: null
    };

    // This should not throw an error
    expect(() => {
      const wrapper = mount(UserCard, {
        props: {
          user: userWithNullProfile
        }
      });

      // Verify the component renders
      expect(wrapper.find('[data-testid="user-card"]').exists()).toBe(true);
      expect(wrapper.find('h2').text()).toBe('testuser');
      
      // Verify name and email elements exist but are empty (not throwing errors)
      expect(wrapper.find('[data-testid="user-name"]').exists()).toBe(true);
      expect(wrapper.find('[data-testid="user-email"]').exists()).toBe(true);
    }).not.toThrow();
  });

  it('should display profile data when user.profile is not null', () => {
    // Verify the component still works correctly when profile exists
    const userWithProfile: User = {
      username: 'testuser',
      profile: {
        name: 'Test User',
        email: 'test@example.com'
      }
    };

    const wrapper = mount(UserCard, {
      props: {
        user: userWithProfile
      }
    });

    expect(wrapper.find('[data-testid="user-name"]').text()).toBe('Test User');
    expect(wrapper.find('[data-testid="user-email"]').text()).toBe('test@example.com');
  });
});
