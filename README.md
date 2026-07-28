## At a glance

**Created:** 2025-11-07

### Problem
Needed a realistic compliance SaaS UI to explore workflows and instrument analytics.

### Solution
A client-side Scrut-like app with Frameworks, Trust Vault, Cloud Testing, Risk, plus Mixpanel tracking.

### Outcome
A demo platform for product/analytics conversations around compliance tooling.

### Links
- GitHub: https://github.com/Vaibhavsoni02/scrut-clone
- Project page: https://vaibhav.pocpe.com/scrut-clone/

---
# Compliance Automation SaaS Platform

A modern, client-side compliance automation platform with integrated Mixpanel analytics for tracking user engagement and time spent across different modules.

## Features

### Email-Based Access
- No traditional login system required
- Access granted via email validation
- Client-side authentication using localStorage

### Modules

1. **Framework Management**
   - Manage compliance frameworks (SOC2, ISO 27001, GDPR, HIPAA, PCI-DSS)
   - Track control implementation status
   - Monitor compliance progress with visual indicators

2. **Trust Vault**
   - Secure document storage and management
   - Document sharing capabilities with stakeholders
   - Filter documents by shared/private status
   - Track document metadata and sharing status

3. **Cloud Test**
   - Automated cloud infrastructure security testing
   - Multi-cloud provider support (AWS, Azure, GCP)
   - Security test execution and monitoring
   - Test scheduling and automation

4. **Risk & Vulnerability Management**
   - Track and manage security vulnerabilities
   - Risk assessment and scoring
   - CVSS scoring integration
   - Remediation timeline tracking

### Mixpanel Analytics
- **Page View Tracking**: Automatically tracks every page view across all modules
- **Time Tracking**: Captures time spent on each page/module
- **User Identification**: Links all events to user email
- **Event Tracking**: Custom events for module access, document views, and user actions

## Tech Stack

- **Frontend**: React 18 with TypeScript
- **Build Tool**: Vite
- **Routing**: React Router v6
- **Analytics**: Mixpanel Browser SDK
- **Styling**: Custom CSS with modern design patterns

## Installation

1. Clone the repository:
```bash
cd scrut-clone
```

2. Install dependencies:
```bash
npm install
```

3. Configure Mixpanel:
   - Sign up for a Mixpanel account at https://mixpanel.com
   - Get your project token
   - Update the token in `src/services/mixpanel.ts`:
   ```typescript
   const MIXPANEL_TOKEN = 'YOUR_MIXPANEL_TOKEN';
   ```

4. Start the development server:
```bash
npm run dev
```

5. Open your browser and navigate to `http://localhost:5173`

## Usage

### First Time Access
1. Enter your email address on the landing page
2. The system will store your email in localStorage
3. You'll be redirected to the dashboard

### Navigation
- Use the sidebar to navigate between modules
- Click on module cards on the dashboard for quick access
- Your email is stored locally and persists across sessions

### Logout
- Click the "Logout" button in the sidebar footer
- This clears your email from localStorage

## Mixpanel Events

The application tracks the following events:

- `User Access Granted`: When a user enters their email
- `Page View`: Every page navigation with page name
- `Page Time Spent`: Time spent on each page (tracked on page exit)
- `Module Accessed`: When a user clicks on a module from the dashboard
- `User Logged Out`: When a user logs out

### Custom Properties
All events include:
- `timestamp`: ISO timestamp of the event
- `email`: User's email address
- Page-specific properties (page name, module name, etc.)

## Project Structure

```
scrut-clone/
├── src/
│   ├── components/
│   │   ├── EmailAccess.tsx      # Email entry component
│   │   └── Layout.tsx            # Main layout with sidebar
│   ├── pages/
│   │   ├── Dashboard.tsx         # Main dashboard
│   │   ├── Framework.tsx         # Framework management module
│   │   ├── TrustVault.tsx        # Document vault module
│   │   ├── CloudTest.tsx         # Cloud testing module
│   │   └── RiskVulnerability.tsx # Risk management module
│   ├── services/
│   │   └── mixpanel.ts           # Mixpanel service layer
│   ├── styles/
│   │   ├── EmailAccess.css
│   │   ├── Layout.css
│   │   ├── Dashboard.css
│   │   └── Module.css
│   ├── App.tsx                   # Main app component
│   └── main.tsx                  # Entry point
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## Building for Production

```bash
npm run build
```

The build output will be in the `dist` directory.

## Preview Production Build

```bash
npm run preview
```

## Key Features Implementation

### Email-Based Access
- No backend authentication required
- Email stored in localStorage
- Persists across browser sessions
- Simple logout functionality

### Mixpanel Integration
- Automatic page view tracking on route changes
- Time tracking with start/end timer methods
- User identification with email
- Custom event tracking for user actions

### Responsive Design
- Mobile-friendly interface
- Flexible grid layouts
- Adaptive sidebar navigation
- Touch-friendly controls

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT License

## Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## Support

For issues and questions, please open an issue on the repository.
