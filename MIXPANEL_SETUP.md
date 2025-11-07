# Mixpanel Analytics Setup

This guide will help you set up comprehensive analytics tracking for your Compliance Automation SaaS platform using Mixpanel.

## Mixpanel Events Overview

### Core Events

1. **User Access Granted**
   - When: User enters email to access the platform
   - Properties: `email`, `timestamp`

2. **Page View**
   - When: User navigates to any page
   - Properties: `page`, `timestamp`

3. **Page Time Spent**
   - When: User leaves a page
   - Properties: `page`, `duration_seconds`, `duration_minutes`, `timestamp`

4. **Module Accessed**
   - When: User clicks a module from the dashboard
   - Properties: `module`, `timestamp`

5. **User Logged Out**
   - When: User clicks logout
   - Properties: `email`, `timestamp`

### Custom Module Events

These events are tracked within specific modules:

- **Framework Selected** - Properties: `framework`
- **Cloud Provider Selected** - Properties: `provider`
- **Cloud Tests Initiated** - Properties: `provider`
- **Document Accessed** - Properties: `document`, `filter`
- **Risk Tab Changed** - Properties: `tab`
- **Vulnerability Viewed** - Properties: `vulnerability`

## Setting Up Mixpanel Dashboards

### Dashboard 1: User Engagement Overview

**Metrics to Track:**
1. Total unique users (by email)
2. Daily active users
3. Average session duration
4. Page views per session
5. Most visited modules

**How to Create:**
1. In Mixpanel, go to "Boards" → "Create Board"
2. Add Insights:
   - **Unique Users**: Use "User Access Granted" event with unique count
   - **DAU**: Use "Page View" with daily unique users
   - **Session Duration**: Sum of "Page Time Spent" durations
   - **Page Views**: Count of "Page View" events
   - **Module Visits**: "Module Accessed" grouped by module name

### Dashboard 2: Module Performance

**Metrics to Track:**
1. Module usage breakdown (pie chart)
2. Average time spent per module
3. Module engagement trend over time
4. Module abandonment rate

**How to Create:**
1. Create Insight for "Module Accessed"
2. Group by `module` property
3. Create time series chart for trends
4. Use Funnels to track module entry → time spent

### Dashboard 3: User Journey

**Metrics to Track:**
1. Entry points (which module users visit first)
2. Navigation patterns (most common paths)
3. Module-to-module transitions
4. Drop-off points

**How to Create:**
1. Use "Flows" feature in Mixpanel
2. Start with "User Access Granted"
3. Add "Page View" events
4. Visualize user paths through the app

### Dashboard 4: Time Analytics

**Metrics to Track:**
1. Average time per page/module
2. Total time spent by users
3. Pages with longest/shortest engagement
4. Time spent distribution

**How to Create:**
1. Use "Page Time Spent" event
2. Group by `page` property
3. Calculate average of `duration_minutes`
4. Create distribution chart for time ranges

## Recommended Mixpanel Reports

### 1. User Retention Report

**Purpose**: See how many users return to the platform

**Setup**:
1. Go to "Reports" → "Retention"
2. First event: "User Access Granted"
3. Return event: "Page View"
4. Time range: Weekly
5. Cohorts: Group by week

### 2. Funnel Report: User Onboarding

**Purpose**: Track user journey from entry to module engagement

**Funnel Steps**:
1. User Access Granted
2. Page View (Dashboard)
3. Module Accessed
4. Page Time Spent > 30 seconds

**Setup**:
1. Go to "Reports" → "Funnels"
2. Add steps in order
3. Set conversion window to 1 day
4. View conversion rates

### 3. Funnel Report: Module Engagement

**Purpose**: Track engagement within each module

**For Framework Module**:
1. Page View (Framework)
2. Framework Selected
3. Page Time Spent > 1 minute

**Repeat for each module**

### 4. User Profile Properties

**Properties to Set**:
- Email (required)
- First seen date
- Last login date
- Total sessions
- Most visited module
- Total time spent

**Implementation**:
Update `src/services/mixpanel.ts`:

```typescript
identifyUser(email: string) {
  if (this.initialized) {
    mixpanel.identify(email);
    mixpanel.people.set({
      $email: email,
      $last_login: new Date().toISOString(),
      'First Seen': new Date().toISOString()
    });

    mixpanel.people.increment('Total Sessions', 1);
  }
}
```

## Custom Insights to Create

### 1. Module Popularity

```javascript
Event: Module Accessed
Group by: module
Visualization: Bar chart or Pie chart
Time range: Last 30 days
```

### 2. Peak Usage Times

```javascript
Event: Page View
Group by: Hour of day
Visualization: Line chart
Time range: Last 7 days
```

### 3. Average Session Length

```javascript
Event: Page Time Spent
Aggregation: Sum duration_minutes
Per user: Divide by Page View count
Visualization: Number
```

### 4. User Engagement Score

Combine multiple metrics:
- Page views (weight: 1)
- Time spent (weight: 2)
- Module accessed (weight: 3)

### 5. Feature Adoption

```javascript
Events:
- Framework Selected
- Document Accessed
- Cloud Tests Initiated
- Vulnerability Viewed

Show: Percentage of users who triggered each event
Time range: Last 30 days
```

## Alerts to Set Up

1. **Low Engagement Alert**
   - Trigger: DAU drops below threshold
   - Action: Email notification

2. **High Bounce Rate**
   - Trigger: Users leave within 10 seconds
   - Action: Slack notification

3. **Module Error Rate**
   - Trigger: Error events exceed threshold
   - Action: PagerDuty alert

## A/B Testing Ideas

1. **Email vs Username**: Test different access methods
2. **Module Order**: Test different sidebar arrangements
3. **Dashboard Layout**: Test card vs list view
4. **Color Schemes**: Test different UI themes

## Privacy & Compliance

### GDPR Compliance

Add to `src/services/mixpanel.ts`:

```typescript
optOut() {
  mixpanel.opt_out_tracking();
}

optIn() {
  mixpanel.opt_in_tracking();
}

deleteUser(email: string) {
  mixpanel.people.delete_user();
}
```

### Data Retention

1. In Mixpanel, go to Settings → Data & Privacy
2. Set data retention period (e.g., 90 days)
3. Enable auto-deletion of old data

## Advanced Tracking

### Add Context to Events

Update tracking calls to include more context:

```typescript
mixpanelService.trackEvent('Document Accessed', {
  document: documentName,
  filter: currentFilter,
  category: documentCategory,
  shared: isShared,
  device: 'desktop',
  browser: navigator.userAgent,
  screen_size: `${window.innerWidth}x${window.innerHeight}`
});
```

### Track Errors

Add error tracking:

```typescript
window.addEventListener('error', (event) => {
  mixpanelService.trackEvent('JavaScript Error', {
    message: event.message,
    filename: event.filename,
    line: event.lineno,
    column: event.colno
  });
});
```

### Track Performance

Add performance tracking:

```typescript
window.addEventListener('load', () => {
  const perfData = performance.timing;
  const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;

  mixpanelService.trackEvent('Page Load Performance', {
    load_time_ms: pageLoadTime,
    page: window.location.pathname
  });
});
```

## Exporting Data

### Create Reports for Stakeholders

1. **Weekly Executive Summary**
   - Total users
   - Active users
   - Top modules
   - Average session time

2. **Monthly Product Report**
   - Feature adoption rates
   - User retention
   - Engagement trends
   - Drop-off analysis

3. **Quarterly Business Review**
   - User growth
   - Usage patterns
   - Module performance
   - ROI metrics

### Export Methods

1. **CSV Export**: Download raw event data
2. **API Export**: Use Mixpanel API for custom reports
3. **Scheduled Reports**: Email reports automatically
4. **Dashboard Sharing**: Share live dashboards with team

## Integration with Other Tools

### Slack Integration

Send alerts to Slack channels:
1. In Mixpanel, go to Settings → Integrations
2. Connect Slack
3. Set up alerts to post to channels

### Email Integration

Set up automated email reports:
1. Create custom dashboard
2. Click "Subscribe"
3. Set frequency (daily, weekly, monthly)
4. Add recipients

## Best Practices

1. **Consistent Naming**: Use clear, consistent event names
2. **Meaningful Properties**: Add context to every event
3. **Regular Review**: Check dashboards weekly
4. **Action on Insights**: Use data to drive decisions
5. **Privacy First**: Respect user privacy
6. **Clean Data**: Remove test events regularly
7. **Document Changes**: Keep track of tracking changes

## Resources

- [Mixpanel Documentation](https://docs.mixpanel.com/)
- [Best Practices](https://mixpanel.com/blog/best-practices/)
- [Event Naming Guide](https://mixpanel.com/blog/event-naming-conventions/)
- [Dashboard Templates](https://mixpanel.com/blog/dashboard-templates/)

## Support

For Mixpanel-specific issues:
- Mixpanel Support: support@mixpanel.com
- Community Forum: community.mixpanel.com
- Status Page: status.mixpanel.com
