import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import UserCard from '../../src/components/UserCard.vue';
import type { User } from '../../src/types';

describe('UserCard - null profile regression test', () => {
  it('should render without error when user.profile is null', () => {
    // This test verifies the fix for the null reference error that occurred
    // when trying to access user.profile.name when profile is null.
    // Before the fix: Would throw "Cannot read properties of null (reading 'name')"
    // After the fix: Should render successfully without the profile information
    
    const userWithNullProfile: User = {
      id: 1,
      username: 'alice',
      profile: null
    };

    // This should not throw an error
    const wrapper = mount(UserCard, {
      props: {
        user: userWithNullProfile
      }
    });

    // Verify the component renders successfully
    expect(wrapper.find('[data-testid="user-card"]').exists()).toBe(true);
    
    // Verify username is displayed
    expect(wrapper.find('h2').text()).toBe('alice');
    
    // Verify profile name and email elements are not rendered when profile is null
    expect(wrapper.find('[data-testid="user-name"]').exists()).toBe(false);
    expect(wrapper.find('[data-testid="user-email"]').exists()).toBe(false);
  });

  it('should render profile information when user.profile exists', () => {
    // This test ensures the fix doesn't break the normal case
    // where profile exists and should be displayed
    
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

    // Verify profile information is rendered when it exists
    expect(wrapper.find('[data-testid="user-name"]').exists()).toBe(true);
    expect(wrapper.find('[data-testid="user-name"]').text()).toBe('Bob Smith');
    expect(wrapper.find('[data-testid="user-email"]').exists()).toBe(true);
    expect(wrapper.find('[data-testid="user-email"]').text()).toBe('bob@example.com');
  });
});