# TGS (Telfer Gateway Society) Landing Page

## Overview
Modern, conversion-optimized landing page for the Telfer Gateway Society at University of Ottawa.

## Current Implementation
This is a **frontend-only implementation with mock data**. All interactions (event registrations, form submissions) are simulated and stored in browser state only.

## Mock Data Location
- `/app/frontend/src/mockData.js` - Contains all mock events, industries, stats, and testimonials

## Components Structure
- `Header.jsx` - Navigation with smooth scroll and mobile menu
- `Hero.jsx` - Main hero section with CTAs and stats
- `Mission.jsx` - Mission statement and problem/solution
- `Industries.jsx` - Three key industries (Engineering, Science, Law)
- `Events.jsx` - Upcoming events with registration (mock)
- `Contact.jsx` - Contact form and information (mock submission)
- `Footer.jsx` - Site footer with links

## Key Features (Frontend Only)
- ✅ Event registration (stores in component state)
- ✅ Contact form submission (shows toast notifications)
- ✅ Smooth scroll navigation
- ✅ Responsive design
- ✅ Toast notifications for user actions
- ✅ Mobile-friendly navigation

## Design
- **Color Scheme**: Burgundy (#8B1538) and Navy, derived from TGS logo
- **Components**: Shadcn UI
- **Icons**: Lucide React
- **Animations**: Smooth transitions and hover effects

## Next Steps for Full Implementation
When ready to add backend:
1. Create API endpoints for event registration
2. Create API endpoints for contact form submissions
3. Add database models for events, registrations, and contacts
4. Integrate frontend with backend APIs
5. Add email notifications for form submissions
6. Add admin panel for managing events
