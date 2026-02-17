import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import UserCard from '../../src/components/UserCard.vue';
import type { User } from '../../src/types';

describe('UserCard - Null Profile Regression Test', () => {
  it('should render without crashing when user.profile is null', () => {
    // This test prevents a TypeError when accessing properties of a null profile
    // Bug: Attempting to read 'user.profile.name' when profile is null throws:
    // "Cannot read properties of null (reading 'name')"
    const userWithNullProfile: User = {
      id: 1,
      username: 'alice',
      profile: null
    };

    // Before fix: This would throw TypeError and crash the component
    // After fix: Component renders safely with optional chaining
    const wrapper = mount(UserCard, {
      props: { user: userWithNullProfile }
    });

    // Verify component renders successfully
    expect(wrapper.find('[data-testid="user-card"]').exists()).toBe(true);
    
    // Verify username is displayed (should always work)
    expect(wrapper.find('h2').text()).toBe('alice');
    
    // Verify profile fields are empty but don't cause errors
    const nameElement = wrapper.find('[data-testid="user-name"]');
    const emailElement = wrapper.find('[data-testid="user-email"]');
    
    expect(nameElement.exists()).toBe(true);
    expect(emailElement.exists()).toBe(true);
    expect(nameElement.text()).toBe('');
    expect(emailElement.text()).toBe('');
  });

  it('should still render profile data correctly when profile exists', () => {
    // Ensure the fix doesn't break the normal case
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