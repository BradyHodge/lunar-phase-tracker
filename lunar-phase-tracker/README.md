# Lunar Phase Tracker

A beautiful, interactive web application for tracking moon phases, illumination percentages, and lunar cycles.

## Features

### Core Functionality
- **Real-time Moon Phase Display** - View the current moon phase with accurate illumination percentage
- **Interactive Calendar** - Browse past and future moon phases on a monthly calendar
- **28-Day Timeline** - Explore the complete lunar cycle with an interactive slider
- **Educational Content** - Learn about moon phases, astronomy facts, and cultural mythology
- **Customizable Settings** - Personalize theme, time format, units, and location

### Technical Features
- Accurate moon phase calculations using astronomical algorithms
- HTML5 Canvas rendering for realistic moon visualizations
- localStorage for persistent user preferences
- Responsive design for mobile, tablet, and desktop
- Pure JavaScript (no frameworks required)

## Project Structure

```
lunar-phase-tracker/
├── index.html              # Main HTML file
├── css/
│   └── styles.css          # All styling
├── js/
│   ├── main.js             # Application entry point
│   ├── moonCalculator.js   # Moon phase calculations
│   ├── moonRenderer.js     # Canvas rendering
│   ├── dateUtils.js        # Date utilities
│   ├── storageManager.js   # localStorage management
│   ├── locationManager.js  # Location handling
│   ├── apiManager.js       # API interactions
│   ├── calendarGenerator.js # Calendar generation
│   └── uiController.js     # UI management
├── data/                   # Educational content (JSON)
└── README.md              # This file
```

## Installation & Usage

### Option 1: Simple Setup
1. Download or clone this repository
2. Open `index.html` in a modern web browser
3. That's it! No build process or dependencies required

### Option 2: Local Server (Recommended)
For the best experience with all features:

```bash
# Using Python 3
cd lunar-phase-tracker
python -m http.server 8000

# Or using Node.js
npx http-server -p 8000
```

Then navigate to `http://localhost:8000` in your browser.

## How It Works

### Moon Phase Calculations
The application calculates moon phases using astronomical formulas:
- Reference point: Known new moon (January 6, 2000)
- Synodic month: 29.53058867 days
- Phase calculation: Position in current lunar cycle
- Illumination: Calculated using cosine curve based on phase angle

### Moon Rendering
The canvas-based moon renderer creates realistic visualizations:
- Accurate shadow rendering based on phase
- Surface details (craters) for added realism
- Ambient glow effects
- Smooth transitions between phases

### Data Storage
User preferences are stored locally using localStorage:
- Location (latitude, longitude, name)
- Theme preference (dark/light)
- Time format (12/24 hour)
- Units (imperial/metric)

## Views

### Dashboard
- Current moon phase with visual representation
- Illumination percentage
- Moonrise and moonset times
- Moon distance from Earth
- Next upcoming major phases

### Calendar
- Monthly view with moon phase icons
- Click any date for detailed information
- Navigate between months
- Highlights major phases (new, first quarter, full, last quarter)

### Timeline
- Interactive 28-day lunar cycle visualization
- Drag slider to preview any point in the cycle
- Progress indicator showing current position
- Visual representation of all eight phases

### Educational
- Comprehensive information about moon phases
- Interesting astronomical facts
- Cultural and mythological significance
- Photography tips for each phase

### Settings
- Location management (manual or auto-detect)
- Theme selection (dark/light)
- Time format preference
- Unit preference (imperial/metric)

## Browser Compatibility

Tested and working on:
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Technologies Used

- **HTML5** - Structure and Canvas API
- **CSS3** - Styling with Grid and Flexbox
- **Vanilla JavaScript (ES6+)** - All functionality
- **localStorage** - Data persistence
- **Geolocation API** - Location detection

## Educational Value

This project demonstrates:
- Astronomical calculations and algorithms
- Canvas-based graphics programming
- DOM manipulation and event handling
- State management without frameworks
- Responsive web design principles
- localStorage for data persistence
- Clean, modular JavaScript architecture

## Future Enhancements

Potential features for expansion:
- Eclipse predictions and visualizations
- Tidal information based on moon phase
- Photo gallery integration
- Social sharing capabilities
- PWA capabilities for offline use
- Integration with actual astronomy APIs
- Augmented reality moon positioning
- Lunar gardening calendar

## Moon Phase Information

### The Eight Phases
1. **New Moon** (0%) - Moon between Earth and Sun
2. **Waxing Crescent** (1-49%) - Growing sliver on right
3. **First Quarter** (50%) - Half moon, right side illuminated
4. **Waxing Gibbous** (51-99%) - More than half illuminated
5. **Full Moon** (100%) - Fully illuminated disk
6. **Waning Gibbous** (99-51%) - Decreasing from full
7. **Last Quarter** (50%) - Half moon, left side illuminated
8. **Waning Crescent** (49-1%) - Shrinking sliver on left

### Special Moon Names
- January: Wolf Moon
- February: Snow Moon
- March: Worm Moon
- April: Pink Moon
- May: Flower Moon
- June: Strawberry Moon
- July: Buck Moon
- August: Sturgeon Moon
- September: Harvest Moon
- October: Hunter's Moon
- November: Beaver Moon
- December: Cold Moon

## Credits

Created as part of W09 Challenge for web development course.

### Resources
- Moon phase calculations based on astronomical algorithms
- Educational content compiled from various astronomy sources
- Special moon names from Native American traditions

## License

This project is open source and available for educational purposes.

## Author

Created for BYU-Idaho Web Development Course
December 2025

---

**Note**: This application uses simplified calculations for demonstration purposes. For scientific research, please use professional astronomy software.
