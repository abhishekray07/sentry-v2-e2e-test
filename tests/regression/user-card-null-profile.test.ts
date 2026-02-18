import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import UserCard from '../../src/components/UserCard.vue';

describe('UserCard - null profile regression test', () => {
  it('should render without crashing when user.profile is null', () => {
    // This test verifies the fix for the null reference error that occurred
    // when accessing user.profile.name and user.profile.email without checking
    // if profile is null. Before the fix, this would throw:
    // "Cannot read properties of null (reading 'name')"
    
    const userWithNullProfile = {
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

    // Verify the component renders
    expect(wrapper.find('[data-testid="user-card"]').exists()).toBe(true);
    
    // Verify username is displayed
    expect(wrapper.find('h2').text()).toBe('alice');
    
    // Verify name and email fields exist but are empty (not throwing errors)
    expect(wrapper.find('[data-testid="user-name"]').exists()).toBe(true);
    expect(wrapper.find('[data-testid="user-email"]').exists()).toBe(true);
    
    // The text content should be empty or undefined, not throw an error
    expect(wrapper.find('[data-testid="user-name"]').text()).toBe('');
    expect(wrapper.find('[data-testid="user-email"]').text()).toBe('');
  });

  it('should display profile data when profile is not null', () => {
    // Sanity check: ensure the component still works correctly with valid data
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