import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import UserCard from '../../src/components/UserCard.vue';
import type { User } from '../../src/types';

describe('UserCard - null profile handling', () => {
  it('should render without crashing when user.profile is null', () => {
    // Regression test for null-reference bug in UserCard template
    // Before fix: accessing user.profile.name threw TypeError when profile was null
    // After fix: optional chaining (user.profile?.name) safely handles null profile
    const userWithNullProfile: User = {
      username: 'alice',
      profile: null
    };

    // This mount would throw TypeError before the fix was applied
    const wrapper = mount(UserCard, {
      props: {
        user: userWithNullProfile
      }
    });

    // Verify component renders successfully
    expect(wrapper.find('[data-testid="user-card"]').exists()).toBe(true);
    expect(wrapper.find('h2').text()).toBe('alice');
    
    // Verify profile fields are empty/undefined when profile is null
    const nameElement = wrapper.find('[data-testid="user-name"]');
    const emailElement = wrapper.find('[data-testid="user-email"]');
    expect(nameElement.text()).toBe('');
    expect(emailElement.text()).toBe('');
  });

  it('should render profile data correctly when profile exists', () => {
    // Verify the fix doesn't break normal operation with valid profile
    const userWithProfile: User = {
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
