import mixpanel from 'mixpanel-browser';

// Replace with your actual Mixpanel token
const MIXPANEL_TOKEN = 'f8ed57c7f00b547818453eff3077624f';

class MixpanelService {
  private initialized = false;
  private pageStartTimes: Map<string, number> = new Map();

  init() {
    if (!this.initialized) {
      mixpanel.init(MIXPANEL_TOKEN, {
        debug: true,
        track_pageview: true,
        persistence: 'localStorage'
      });
      this.initialized = true;
    }
  }

  identifyUser(email: string) {
    if (this.initialized) {
      mixpanel.identify(email);
      mixpanel.people.set({
        $email: email,
        $last_login: new Date().toISOString()
      });
    }
  }

  trackPageView(pageName: string, properties?: Record<string, any>) {
    if (this.initialized) {
      mixpanel.track('Page View', {
        page: pageName,
        timestamp: new Date().toISOString(),
        ...properties
      });
    }
  }

  startPageTimer(pageName: string) {
    this.pageStartTimes.set(pageName, Date.now());
  }

  endPageTimer(pageName: string) {
    const startTime = this.pageStartTimes.get(pageName);
    if (startTime && this.initialized) {
      const timeSpent = Math.round((Date.now() - startTime) / 1000); // in seconds
      mixpanel.track('Page Time Spent', {
        page: pageName,
        duration_seconds: timeSpent,
        duration_minutes: Math.round(timeSpent / 60 * 10) / 10,
        timestamp: new Date().toISOString()
      });
      this.pageStartTimes.delete(pageName);
    }
  }

  trackEvent(eventName: string, properties?: Record<string, any>) {
    if (this.initialized) {
      mixpanel.track(eventName, {
        timestamp: new Date().toISOString(),
        ...properties
      });
    }
  }

  trackModuleAccess(moduleName: string) {
    this.trackEvent('Module Accessed', {
      module: moduleName
    });
  }
}

export const mixpanelService = new MixpanelService();
