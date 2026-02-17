import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import UserCard from '../../src/components/UserCard.vue';
import type { User } from '../../src/types';

describe('UserCard - Null Profile Regression', () => {
  it('should render without error when user.profile is null', () => {
    // This test verifies the fix for: TypeError: Cannot read properties of null (reading 'name')
    // Before fix: Accessing user.profile.name throws when profile is null
    // After fix: Optional chaining (?.) safely handles null profile
    const userWithNullProfile: User = {
      id: 1,
      username: 'alice',
      profile: null
    };

    // Should not throw an error during mount
    expect(() => {
      mount(UserCard, {
        props: { user: userWithNullProfile }
      });
    }).not.toThrow();
  });

  it('should display empty strings for name and email when profile is null', () => {
    // Verifies graceful degradation when profile data is unavailable
    const userWithNullProfile: User = {
      id: 1,
      username: 'alice',
      profile: null
    };

    const wrapper = mount(UserCard, {
      props: { user: userWithNullProfile }
    });

    // Username should still display
    expect(wrapper.find('h2').text()).toBe('alice');
    
    // Name and email fields should exist but be empty (not throw errors)
    const nameElement = wrapper.find('[data-testid="user-name"]');
    const emailElement = wrapper.find('[data-testid="user-email"]');
    
    expect(nameElement.exists()).toBe(true);
    expect(emailElement.exists()).toBe(true);
    expect(nameElement.text()).toBe('');
    expect(emailElement.text()).toBe('');
  });
});
