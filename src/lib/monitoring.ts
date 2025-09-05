// Monitoring et observabilité pour le site

interface ErrorInfo {
  message: string;
  stack?: string;
  componentStack?: string;
  errorBoundary?: string;
  timestamp: number;
  userAgent: string;
  url: string;
}

interface PerformanceMetric {
  name: string;
  value: number;
  timestamp: number;
  url: string;
}

class MonitoringService {
  private errorQueue: ErrorInfo[] = [];
  private performanceQueue: PerformanceMetric[] = [];
  private isOnline = navigator.onLine;

  constructor() {
    this.setupErrorHandling();
    this.setupPerformanceMonitoring();
    this.setupOnlineStatusMonitoring();
  }

  private setupErrorHandling() {
    // Capture des erreurs JavaScript globales
    window.addEventListener('error', (event) => {
      this.captureError({
        message: event.message,
        stack: event.error?.stack,
        timestamp: Date.now(),
        userAgent: navigator.userAgent,
        url: window.location.href,
      });
    });

    // Capture des erreurs de promesses non gérées
    window.addEventListener('unhandledrejection', (event) => {
      this.captureError({
        message: `Unhandled Promise Rejection: ${event.reason}`,
        stack: event.reason?.stack,
        timestamp: Date.now(),
        userAgent: navigator.userAgent,
        url: window.location.href,
      });
    });
  }

  private setupPerformanceMonitoring() {
    // Observer les métriques de performance
    if ('PerformanceObserver' in window) {
      const observer = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          if (entry.entryType === 'navigation') {
            const navEntry = entry as PerformanceNavigationTiming;
            this.capturePerformanceMetric('page_load_time', navEntry.loadEventEnd - navEntry.loadEventStart);
            this.capturePerformanceMetric('dom_content_loaded', navEntry.domContentLoadedEventEnd - navEntry.domContentLoadedEventStart);
            this.capturePerformanceMetric('first_paint', navEntry.responseEnd - navEntry.requestStart);
          }
        }
      });

      observer.observe({ entryTypes: ['navigation', 'paint'] });
    }
  }

  private setupOnlineStatusMonitoring() {
    window.addEventListener('online', () => {
      this.isOnline = true;
      this.flushQueues();
    });

    window.addEventListener('offline', () => {
      this.isOnline = false;
    });
  }

  public captureError(error: ErrorInfo) {
    this.errorQueue.push(error);
    
    // Envoyer immédiatement les erreurs critiques
    if (this.isOnline) {
      this.sendErrorToServer(error);
    }
  }

  public capturePerformanceMetric(name: string, value: number) {
    const metric: PerformanceMetric = {
      name,
      value,
      timestamp: Date.now(),
      url: window.location.href,
    };

    this.performanceQueue.push(metric);

    if (this.isOnline) {
      this.sendPerformanceMetricToServer(metric);
    }
  }

  private async sendErrorToServer(error: ErrorInfo) {
    try {
      await fetch('/api/errors', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(error),
      });
    } catch (err) {
      console.error('Failed to send error to server:', err);
    }
  }

  private async sendPerformanceMetricToServer(metric: PerformanceMetric) {
    try {
      await fetch('/api/performance', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(metric),
      });
    } catch (err) {
      console.error('Failed to send performance metric to server:', err);
    }
  }

  private flushQueues() {
    // Envoyer les erreurs en attente
    this.errorQueue.forEach(error => this.sendErrorToServer(error));
    this.errorQueue = [];

    // Envoyer les métriques en attente
    this.performanceQueue.forEach(metric => this.sendPerformanceMetricToServer(metric));
    this.performanceQueue = [];
  }

  public trackUserAction(action: string, properties?: Record<string, any>) {
    if (this.isOnline) {
      fetch('/api/analytics', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          action,
          properties,
          timestamp: Date.now(),
          url: window.location.href,
        }),
      }).catch(err => console.error('Failed to track user action:', err));
    }
  }
}

// Instance singleton
export const monitoring = new MonitoringService();

// Hook React pour capturer les erreurs de composants
export const useErrorBoundary = () => {
  const captureError = (error: Error, errorInfo: any) => {
    monitoring.captureError({
      message: error.message,
      stack: error.stack,
      componentStack: errorInfo.componentStack,
      timestamp: Date.now(),
      userAgent: navigator.userAgent,
      url: window.location.href,
    });
  };

  return { captureError };
};
