// Performance monitoring utility
export const performanceTracker = {
  startTime: null,
  
  start() {
    this.startTime = performance.now();
  },
  
  end(label = 'Operation') {
    if (this.startTime) {
      const duration = performance.now() - this.startTime;
      console.log(`${label} took ${duration.toFixed(2)}ms`);
      this.startTime = null;
      return duration;
    }
  },
  
  measure(fn, label = 'Function') {
    const start = performance.now();
    const result = fn();
    const duration = performance.now() - start;
    console.log(`${label} took ${duration.toFixed(2)}ms`);
    return result;
  },
  
  measureAsync: async (fn, label = 'Async Function') => {
    const start = performance.now();
    const result = await fn();
    const duration = performance.now() - start;
    console.log(`${label} took ${duration.toFixed(2)}ms`);
    return result;
  }
};

// Web Vitals tracking
export const trackWebVitals = () => {
  if ('web-vital' in window) {
    // Track Core Web Vitals
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        console.log(`${entry.name}: ${entry.value}ms`);
      }
    }).observe({ entryTypes: ['measure', 'navigation', 'paint'] });
  }
};

// Lazy loading utility
export const createLazyLoader = () => {
  if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;
          img.setAttribute('data-loaded', 'true');
          observer.unobserve(img);
        }
      });
    });
    
    return imageObserver;
  }
  return null;
};
