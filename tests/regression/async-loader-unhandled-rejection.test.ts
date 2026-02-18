import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { mount } from '@vue/test-utils';
import AsyncLoader from '../../src/components/AsyncLoader.vue';

describe('AsyncLoader - Unhandled Promise Rejection Regression', () => {
  let unhandledRejectionHandler: ((event: PromiseRejectionEvent) => void) | null = null;
  let rejectionSpy: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    rejectionSpy = vi.fn();
    // Set up listener for unhandled promise rejections
    unhandledRejectionHandler = (event: PromiseRejectionEvent) => {
      rejectionSpy(event.reason);
    };
    window.addEventListener('unhandledrejection', unhandledRejectionHandler as any);
  });

  afterEach(() => {
    if (unhandledRejectionHandler) {
      window.removeEventListener('unhandledrejection', unhandledRejectionHandler as any);
    }
    vi.clearAllMocks();
  });

  it('should handle async errors in onMounted without unhandled promise rejection', async () => {
    // This test verifies that async errors in the onMounted lifecycle hook are properly caught
    // and do not result in unhandled promise rejections. Without the try-catch fix,
    // this test would fail because the Promise.reject() would propagate as unhandled.
    
    const consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    
    const wrapper = mount(AsyncLoader);
    
    // Wait for async operations to complete
    await new Promise(resolve => setTimeout(resolve, 100));
    
    // Verify the component is still showing "Loading..." state
    expect(wrapper.text()).toContain('Loading...');
    
    // Verify that the error was caught and logged (the fix behavior)
    expect(consoleErrorSpy).toHaveBeenCalledWith(
      'Failed to load data:',
      expect.objectContaining({ message: 'Async data load failed' })
    );
    
    // Most importantly: verify NO unhandled promise rejection occurred
    expect(rejectionSpy).not.toHaveBeenCalled();
    
    consoleErrorSpy.mockRestore();
  });

  it('should not crash the component when async data loading fails', async () => {
    // This test ensures the component remains mounted and functional even when
    // the async operation in onMounted fails. Without proper error handling,
    // the component would be in an inconsistent state.
    
    vi.spyOn(console, 'error').mockImplementation(() => {});
    
    const wrapper = mount(AsyncLoader);
    
    await new Promise(resolve => setTimeout(resolve, 100));
    
    // Component should still be mounted and display the loading state
    expect(wrapper.find('[data-testid="async-loader"]').exists()).toBe(true);
    expect(wrapper.text()).toContain('Loading...');
    
    // Verify no unhandled rejection
    expect(rejectionSpy).not.toHaveBeenCalled();
  });
});
