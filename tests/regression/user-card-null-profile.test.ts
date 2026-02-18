import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import UserCard from '../../src/components/UserCard.vue';
import type { User } from '../../src/types';

describe('UserCard - null profile regression test', () => {
  it('should render without error when user.profile is null', () => {
    // This test verifies the fix for null reference error when profile is null
    // Before fix: Would throw "Cannot read properties of null (reading 'name')"
    // After fix: Should render safely with optional chaining
    const userWithNullProfile: User = {
      id: 1,
      username: 'alice',
      profile: null
    };

    // This should not throw an error
    expect(() => {
      const wrapper = mount(UserCard, {
        props: { user: userWithNullProfile }
      });

      // Verify the component renders
      expect(wrapper.find('[data-testid="user-card"]').exists()).toBe(true);
      expect(wrapper.find('h2').text()).toBe('alice');
      
      // Profile fields should be empty/undefined when profile is null
      const nameElement = wrapper.find('[data-testid="user-name"]');
      const emailElement = wrapper.find('[data-testid="user-email"]');
      
      expect(nameElement.exists()).toBe(true);
      expect(emailElement.exists()).toBe(true);
      
      // Text should be empty or just whitespace when profile is null
      expect(nameElement.text().trim()).toBe('');
      expect(emailElement.text().trim()).toBe('');
    }).not.toThrow();
  });

  it('should still display profile data when profile exists', () => {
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
