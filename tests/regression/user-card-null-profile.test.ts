import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import UserCard from '../../src/components/UserCard.vue';
import type { User } from '../../src/types';

describe('UserCard - null profile regression test', () => {
  it('should render without crashing when user.profile is null', () => {
    // This test prevents regression of the null reference error that occurred
    // when trying to access user.profile.name and user.profile.email
    // when profile is null (as seen with user 'alice')
    const userWithNullProfile: User = {
      username: 'alice',
      profile: null
    };

    // Before fix: This would throw "Cannot read properties of null (reading 'name')"
    // After fix: Component renders safely with optional chaining
    const wrapper = mount(UserCard, {
      props: {
        user: userWithNullProfile
      }
    });

    // Verify component renders without throwing
    expect(wrapper.find('[data-testid="user-card"]').exists()).toBe(true);
    expect(wrapper.find('h2').text()).toBe('alice');
    
    // Verify name and email elements exist but are empty when profile is null
    expect(wrapper.find('[data-testid="user-name"]').exists()).toBe(true);
    expect(wrapper.find('[data-testid="user-email"]').exists()).toBe(true);
    expect(wrapper.find('[data-testid="user-name"]').text()).toBe('');
    expect(wrapper.find('[data-testid="user-email"]').text()).toBe('');
  });

  it('should still render profile data correctly when profile exists', () => {
    // Verify the fix doesn't break normal functionality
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