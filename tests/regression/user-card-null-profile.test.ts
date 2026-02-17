import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import UserCard from '../../src/components/UserCard.vue';

describe('UserCard - Null Profile Regression Test', () => {
  it('should handle user with null profile without throwing TypeError', () => {
    // This test verifies the fix for null reference error when user.profile is null
    // Before fix: Attempting to access user.profile.name would throw "Cannot read property 'name' of null"
    // After fix: Optional chaining (?.) safely handles null profile
    
    const userWithNullProfile = {
      id: 1,
      username: 'alice',
      profile: null
    };

    // This should not throw an error
    expect(() => {
      const wrapper = mount(UserCard, {
        props: {
          user: userWithNullProfile
        }
      });

      // Verify the component renders without crashing
      expect(wrapper.find('[data-testid="user-card"]').exists()).toBe(true);
      expect(wrapper.find('h2').text()).toBe('alice');
      
      // Verify that name and email fields render empty/undefined gracefully
      const nameElement = wrapper.find('[data-testid="user-name"]');
      const emailElement = wrapper.find('[data-testid="user-email"]');
      
      expect(nameElement.exists()).toBe(true);
      expect(emailElement.exists()).toBe(true);
      
      // Should not display 'undefined' or crash - just empty content
      expect(nameElement.text()).toBe('');
      expect(emailElement.text()).toBe('');
    }).not.toThrow();
  });

  it('should correctly display profile data when profile exists', () => {
    // Verify that the fix doesn't break the normal case with valid profile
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
