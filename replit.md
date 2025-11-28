# Biomedical Technology Board

## Overview
An ultra-modern, fully responsive multi-page website showcasing biomedical technologies for the course "Application of Bioinstrumentation and Biomedical Technologies" (BI3015, Group 601) at Tecnológico de Monterrey.

### Purpose
Academic digital product exploring three key biomedical technologies:
- Pacemakers
- Defibrillators
- Electrosurgical Units

### Team
- **Professor:** Alejandro Santos Díaz
- **Members:**
  - Fernando Quirarte (A01786114)
  - Héctor Santiago (A01666350)
  - Emilio Romero (A01667005)

## Project Architecture

### File Structure
```
/
├── index.html          # Homepage with hero, technology cards, about section
├── pacemakers.html     # Pacemaker technology details
├── defibrillators.html # Defibrillator technology details
├── electrosurgery.html # Electrosurgical unit details
├── styles.css          # All styling (glassmorphism, animations, responsive)
├── script.js           # JavaScript (particles, scroll animations, transitions)
└── replit.md           # Project documentation
```

### Technology Stack
- **HTML5** - Semantic markup
- **CSS3** - Glassmorphism, animations, CSS Grid, Flexbox
- **Vanilla JavaScript** - ES6+, IntersectionObserver API
- **Google Fonts** - Inter, Poppins

### Key Features
1. **Visual Design**
   - Neon cyan/turquoise color scheme
   - Glassmorphism panels with blur effects
   - Animated gradient backgrounds
   - Floating particles and blobs
   - 3D depth with shadows

2. **Animations**
   - Parallax hero section
   - Scroll reveal animations (fade, slide, scale)
   - Hover micro-interactions
   - Page fade transitions
   - Floating background particles

3. **Responsive Design**
   - Mobile-first approach
   - Breakpoints: 480px, 768px, 1024px
   - Mobile hamburger menu

4. **Content Structure**
   Each technology page includes:
   - Anatomy & Physiology
   - Must-Know Information
   - Base Technology/Instrumentation
   - Advantages & Limitations
   - Principal Applications
   - Potential Improvements
   - 1970s vs Today comparison table

## Development

### Running Locally
The site is served using Python's built-in HTTP server on port 5000.

### Deployment
Designed for Vercel static hosting. All files are in the root directory for easy deployment.

## Recent Changes
- Initial creation of all pages and assets
- Implemented glassmorphism design system
- Added scroll reveal animations with IntersectionObserver
- Created floating particle system
- Implemented page transition effects
- Added responsive mobile navigation
- Created comparison tables for each technology
