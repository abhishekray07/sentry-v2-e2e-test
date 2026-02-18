import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import WatcherBug from '../../src/components/WatcherBug.vue';

describe('WatcherBug - Regression Test', () => {
  it('should prevent counter from exceeding 0 without throwing error', async () => {
    // This test verifies that the watcher validation gracefully resets the counter
    // instead of throwing an error when the user tries to increment beyond 0.
    // Before fix: clicking increment would throw 'Watcher validation failed: counter exceeded limit'
    // After fix: counter should remain at 0 and no error should be thrown
    
    const wrapper = mount(WatcherBug);
    const incrementBtn = wrapper.find('[data-testid="increment-btn"]');
    
    // Counter should start at 0
    expect(wrapper.text()).toContain('Counter: 0');
    
    // Click increment - this should NOT throw an error
    // Before fix: this would throw and crash the component
    // After fix: watcher resets counter to previous valid value (0)
    await incrementBtn.trigger('click');
    await wrapper.vm.$nextTick();
    
    // Counter should remain at 0 (validation prevents exceeding 0)
    expect(wrapper.text()).toContain('Counter: 0');
    
    // Multiple increments should also be handled gracefully
    await incrementBtn.trigger('click');
    await wrapper.vm.$nextTick();
    
    expect(wrapper.text()).toContain('Counter: 0');
  });
});
