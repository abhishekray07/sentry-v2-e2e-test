import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import UserCard from '../../src/components/UserCard.vue';
import type { User } from '../../src/types';

describe('UserCard - null profile regression test', () => {
  it('should render without crashing when user.profile is null', () => {
    // This test prevents a regression where accessing user.profile.name or user.profile.email
    // throws a TypeError when profile is null. Before the fix (without optional chaining),
    // this test would fail with: "Cannot read properties of null (reading 'name')"
    const userWithNullProfile: User = {
      id: 1,
      username: 'alice',
      profile: null
    };

    // Should not throw an error during render
    const wrapper = mount(UserCard, {
      props: {
        user: userWithNullProfile
      }
    });

    // Verify component renders successfully
    expect(wrapper.find('[data-testid="user-card"]').exists()).toBe(true);
    
    // Verify username is displayed
    expect(wrapper.find('h2').text()).toBe('alice');
    
    // Verify name and email elements exist but are empty (not throwing errors)
    expect(wrapper.find('[data-testid="user-name"]').exists()).toBe(true);
    expect(wrapper.find('[data-testid="user-email"]').exists()).toBe(true);
    expect(wrapper.find('[data-testid="user-name"]').text()).toBe('');
    expect(wrapper.find('[data-testid="user-email"]').text()).toBe('');
  });

  it('should still render profile data when profile is not null', () => {
    // Verify that the fix doesn't break the normal case where profile exists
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
