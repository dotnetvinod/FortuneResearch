# Fortune Research Website

A responsive, modern React.js website for Fortune Research - a company providing outsourcing solutions including recruitment support, database management, CV formatting, and digital marketing services.

## Features

- **Responsive Design** - Works seamlessly on desktop, tablet, and mobile devices
- **Modern Animations** - Smooth transitions and scroll-triggered effects using Framer Motion
- **Rich Color Scheme** - Dark purple/indigo primary colors with red and orange accents
- **Services Dropdown** - Database Solution, Research Solution, CV Formatting, Recruitment, Digital Marketing
- **Complete Pages** - Home, About, Contact, and all service pages with exact content from design specs

## Getting Started

### Prerequisites

- Node.js 20.19+ or 22.12+ (Vite 7 requirement)
- npm or yarn

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
├── components/     # Header, Footer, SocialSidebar
├── pages/          # Home, About, Contact, Service pages
├── App.jsx         # Main app with routing
└── index.css       # Global styles and CSS variables
```

## Pages

- **Home** - Hero section, Solutions cards, Mission & Vision, Stats, Approach, CTA
- **About** - Introduction, Company Overview, What We Do, Team, Specialities
- **Contact** - Contact form, Chat section, Visit Our Office with map
- **Database Solution** - Fields and services details
- **Research Solution** - Services list
- **CV Formatting** - Resume formatting info, Why Outsource
- **Recruitment** - Vision/Mission/Values, How We Help, Sector Experience
- **Digital Marketing** - Services, Pricing, Newsletter

## Tech Stack

- React 19
- React Router DOM
- Framer Motion
- Vite 7
