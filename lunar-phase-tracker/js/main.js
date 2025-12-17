// main.js - Main application entry point

const App = {
    // Initialize the application
    async initialize() {
        console.log('Lunar Phase Tracker initializing...');

        // Show loading spinner
        const spinner = document.getElementById('loadingSpinner');
        spinner.classList.add('active');

        try {
            // Initialize location
            await LocationManager.initialize();

            // Initialize UI
            UIController.initialize();

            // Load dashboard data
            await this.loadDashboard();

            // Hide loading spinner
            spinner.classList.remove('active');

            console.log('Application initialized successfully');
        } catch (error) {
            console.error('Error initializing application:', error);
            spinner.classList.remove('active');
            alert('Error initializing application. Using default values.');
            
            // Load with defaults
            await this.loadDashboard();
        }
    },

    // Load dashboard data
    async loadDashboard() {
        const today = new Date();
        const location = LocationManager.getLocation();

        // Update location display
        const locationName = document.getElementById('locationName');
        if (locationName) {
            locationName.textContent = LocationManager.formatLocation(location);
        }

        // Calculate moon phase
        const phaseData = MoonCalculator.calculatePhase(today);

        // Update phase display
        const phaseName = document.getElementById('phaseName');
        const illumination = document.getElementById('illumination');
        const currentDate = document.getElementById('currentDate');

        if (phaseName) {
            const specialName = MoonCalculator.getSpecialMoonName(today);
            phaseName.innerHTML = `${phaseData.phaseEmoji} ${phaseData.phaseName}${specialName ? ` (${specialName})` : ''}`;
        }

        if (illumination) {
            illumination.textContent = `${phaseData.illumination}%`;
        }

        if (currentDate) {
            currentDate.textContent = DateUtils.formatDate(today);
        }

        // Draw moon on canvas
        const moonCanvas = document.getElementById('moonCanvas');
        if (moonCanvas) {
            MoonRenderer.drawMoon(moonCanvas, phaseData.illumination, phaseData.phase);
        }

        // Load moon times
        await this.loadMoonTimes(location, today);

        // Load next phases
        this.loadNextPhases(today);

        // Calculate and display distance
        this.displayDistance(today);
    },

    // Load moon rise/set times
    async loadMoonTimes(location, date) {
        try {
            const moonTimes = await APIManager.getMoonTimes(location.lat, location.lon, date);
            const settings = StorageManager.getSettings();
            const is24Hour = settings.timeFormat === '24';

            const moonrise = document.getElementById('moonrise');
            const moonset = document.getElementById('moonset');

            if (moonrise) {
                moonrise.textContent = DateUtils.formatTime(moonTimes.moonrise, is24Hour);
            }

            if (moonset) {
                const isSameDay = DateUtils.isSameDay(moonTimes.moonrise, moonTimes.moonset);
                const timeStr = DateUtils.formatTime(moonTimes.moonset, is24Hour);
                moonset.textContent = isSameDay ? timeStr : `${timeStr} (next day)`;
            }
        } catch (error) {
            console.error('Error loading moon times:', error);
        }
    },

    // Load next phases
    loadNextPhases(date) {
        const nextPhases = MoonCalculator.findNextPhases(date, 4);
        const container = document.getElementById('nextPhasesList');

        if (container) {
            container.innerHTML = '';

            nextPhases.forEach(phase => {
                const item = document.createElement('div');
                item.className = 'phase-item';

                const phaseName = document.createElement('span');
                phaseName.textContent = `${phase.emoji} ${phase.name}`;

                const phaseDate = document.createElement('span');
                phaseDate.textContent = DateUtils.formatDate(phase.date, 'short') + 
                    ` (${Math.ceil(phase.daysUntil)}d)`;

                item.appendChild(phaseName);
                item.appendChild(phaseDate);
                container.appendChild(item);
            });
        }
    },

    // Display moon distance
    displayDistance(date) {
        const distance = MoonCalculator.calculateDistance(date);
        const distanceElement = document.getElementById('distance');
        const settings = StorageManager.getSettings();

        if (distanceElement) {
            if (settings.units === 'metric') {
                const km = Math.round(distance * 1.60934);
                distanceElement.textContent = `${km.toLocaleString()} km`;
            } else {
                distanceElement.textContent = `${distance.toLocaleString()} miles`;
            }
        }
    }
};

// Initialize app when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        App.initialize();
    });
} else {
    App.initialize();
}
