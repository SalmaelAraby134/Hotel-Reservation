# LuxeStay — Premium Hotel Booking Platform

A sophisticated, fully responsive hotel booking web application built with pure HTML5, CSS3, and JavaScript. Designed and developed as a graduation project showcasing modern web development practices without frameworks.

## 🎯 Overview

LuxeStay is a premium hotel reservation platform that allows users to browse hotel categories, view detailed room information, and complete multi-step bookings. The platform features a luxury-focused design with smooth animations, custom interactions, and an intuitive user experience.

## ✨ Features

- **Category Browsing** - Explore 5 hotel categories: Luxury, Business, Family, Budget, and Beach Resorts
- **Room Filtering & Sorting** - Filter by category and sort by price
- **Detailed Room Views** - Modal-based room details with full information
- **Multi-Step Reservation** - 3-step booking process: Details → Dates → Confirmation
- **Dynamic Calculations** - Real-time price calculations with taxes included
- **Responsive Design** - Fully responsive layout for mobile, tablet, and desktop
- **Smooth Animations** - Reveal animations, scroll triggers, and interactive effects
- **Custom Cursor** - Premium custom cursor interaction
- **Local Storage** - Persistent room and category selection
- **Page Transitions** - Loader animation and smooth page navigation

## 📁 Project Structure

```
hotel-reservation/
├── css/
│   └── style.css           # All styling (30KB+)
├── js/
│   └── main.js             # Core functionality (5KB)
├── index.html              # Home page
├── categories.html         # Hotel categories
├── rooms.html              # Room listings & details
├── reservation.html        # Booking form
└── README.md              # This file
```

## 🎨 Design System

### Color Palette
- **Gold**: `#c9a84c` - Primary accent
- **Dark**: `#0a0a0f` - Background
- **Surface**: `#16161f` - Cards and panels
- **Text**: `#e8e8f0` - Primary text

### Typography
- **Display Font**: Cormorant Garamond (serif) - Titles & headings
- **Body Font**: Jost (sans-serif) - Body text & UI

## 🚀 Getting Started

### Quick Start
Simply open `index.html` in a modern web browser. No build process or dependencies required.

```bash
# Option 1: Open directly
open index.html

# Option 2: Use a local server (recommended)
python -m http.server 8000
# Then visit http://localhost:8000
```

### Browser Requirements
- Chrome/Edge: Latest 2 versions
- Firefox: Latest 2 versions
- Safari: Latest 2 versions
- Mobile browsers: iOS Safari 12+, Chrome for Android

## 📖 Usage Guide

### Browsing Hotels
1. Visit `index.html` or click "Explore Hotels" from the homepage
2. Click on a hotel category to view available rooms
3. Use filters to narrow by category or sort by price

### Viewing Room Details
- Click "View Details" on any room card
- Modal opens with full room information, amenities, and pricing
- Click "Reserve This Room" to proceed to booking

### Making a Reservation
1. **Step 1 - Personal Details**: Enter name, email, phone, and guest count
2. **Step 2 - Dates & Rooms**: Select check-in/check-out dates and rooms
3. **Step 3 - Confirmation**: Review booking details and confirm
4. **Booking Reference**: Receive confirmation with reference number

## 🔧 Technical Details

### JavaScript Features
- **Intersection Observer API** - Lazy loading and reveal animations
- **LocalStorage** - Persistent data storage between pages
- **DOM Manipulation** - Dynamic rendering of room data
- **Event Listeners** - Mouse, scroll, and click interactions
- **Date Calculations** - Night counting and price computations

### CSS Techniques
- **CSS Grid & Flexbox** - Responsive layouts
- **CSS Variables** - Dynamic theming system
- **Animations & Transitions** - Smooth visual effects
- **Media Queries** - Mobile, tablet, desktop breakpoints
- **Backdrop Filters** - Glassmorphism effects

### Performance Optimizations
- Single CSS file (no separate stylesheets)
- Single JS file (no module bundling)
- Smooth scrolling enabled
- Optimized animations with GPU acceleration
- Efficient DOM queries and event delegation

## 📱 Responsive Breakpoints

- **Desktop**: 1024px and above
- **Tablet**: 768px - 1023px
- **Mobile**: Below 768px

All pages are fully responsive with optimized layouts for each breakpoint.

## 🎯 Room Data

The platform features 10 pre-loaded rooms across 5 categories:

### Luxury (2 rooms)
- Royal Penthouse Suite - $950/night
- Imperial Grand Suite - $750/night

### Business (2 rooms)
- Executive Corner Suite - $320/night
- Skyline Business Room - $210/night

### Family (2 rooms)
- Family Bungalow Suite - $480/night
- Garden Family Villa - $390/night

### Budget (2 rooms)
- Smart Comfort Room - $89/night
- Standard Queen Room - $65/night

### Beach (2 rooms)
- Oceanfront Villa - $820/night
- Coral Beach Cabana - $540/night

## 🔐 Data Handling

- **Client-side only** - All data processing happens in the browser
- **LocalStorage** - Selected rooms and categories persist across sessions
- **No backend required** - Fully static frontend application
- **Form data** - Not submitted anywhere (demo only)

## 🎬 Animation System

### Reveal Animations
- `.reveal` - Fade in + slide up
- `.reveal-left` - Slide in from left
- `.reveal-right` - Slide in from right
- Triggered on scroll with IntersectionObserver

### Interactive Effects
- Custom cursor scaling on hover
- Card hover transforms
- Button hover animations
- Modal pop-in animations

## 🛠️ Customization

### Changing Colors
Edit CSS variables in `css/style.css`:
```css
:root {
  --gold: #c9a84c;
  --dark: #0a0a0f;
  /* Update these values */
}
```

### Adding New Rooms
Edit the `allRooms` array in `rooms.html` or `reservation.html`:
```javascript
const allRooms = [
  {id:1, name:"Room Name", category:"luxury", price:500, ...}
];
```

### Modifying Room Categories
Update category colors in CSS:
```css
.cat-luxury { background: linear-gradient(...); }
.cat-business { background: linear-gradient(...); }
/* Add more categories */
```

## 📊 Page Breakdown

### index.html (Home)
- Hero section with CTA
- Vision & Mission cards
- Developer info section
- Features showcase (4 columns)
- Contact form
- Footer

### categories.html (Hotels)
- Page hero
- 5 category cards (2x2 + 1 wide)
- Click to navigate to room listings

### rooms.html (Room Details)
- Page hero
- Filter bar (category + sort)
- 3-column grid of rooms
- Modal with full room details
- Responsive grid (1-3 columns)

### reservation.html (Booking)
- Multi-step form indicator
- 3-step booking process
- Sidebar summary panel
- Real-time price calculations
- Success confirmation modal

## 🎯 Future Enhancements

- Backend integration for real bookings
- User authentication & accounts
- Payment gateway integration
- Calendar date picker
- Search functionality
- Review & rating system
- Wishlist feature
- Email confirmation service
- Admin dashboard

## 📝 Code Standards

- **HTML**: Semantic structure with proper hierarchy
- **CSS**: BEM-inspired naming, organized sections
- **JavaScript**: Vanilla JS, no frameworks, clean comments
- **Comments**: Section headers with `──` delimiters

## 🤝 Contributing

This is a graduation project. For modifications:
1. Maintain the design system
2. Follow existing code conventions
3. Test on multiple devices
4. Ensure animations remain smooth

## 📄 License

Created as a graduation project. All rights reserved.

---

**LuxeStay** © 2025 - Premium Hotel Booking Platform
Developed as TT284 Graduation Project

### Contact
- **Email**: hello@luxestay.com
- **Phone**: +1 (800) LUXE-STAY
- **Location**: Dubai, United Arab Emirates
