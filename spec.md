# OSINT Intelligence Platform (Simplified)

## Current State
New project — no existing application files.

## Requested Changes (Diff)

### Add
- Dark cyber-themed single-page app with sidebar navigation
- OSINT Modules (all simulated/frontend): IP Lookup, Domain/Whois, Email Intel, Phone Lookup, Username Search, Geolocation, Network Tools
- Investigations page: save and manage investigation notes
- Reports page: view saved query results
- Analytics Dashboard: show simulated metrics and integration status cards (GA4, Mixpanel, Hotjar, etc.)
- Backend: store investigations and reports in stable memory

### Modify
N/A

### Remove
N/A

## Implementation Plan
1. Backend: store investigations (title, notes, timestamp) and reports (module, query, result, timestamp)
2. Frontend: dark cyber UI with sidebar, 9 pages/modules, simulated OSINT query results with realistic mock data
3. Analytics dashboard with integration status cards and simulated metric charts
