// storageManager.js - Handles localStorage operations

const StorageManager = {
    // Keys for localStorage
    KEYS: {
        LOCATION: 'lunarTracker_location',
        SETTINGS: 'lunarTracker_settings',
        SAVED_LOCATIONS: 'lunarTracker_savedLocations'
    },

    // Get location from localStorage
    getLocation() {
        const stored = localStorage.getItem(this.KEYS.LOCATION);
        if (stored) {
            try {
                return JSON.parse(stored);
            } catch (e) {
                console.error('Error parsing location:', e);
                return null;
            }
        }
        return null;
    },

    // Save location to localStorage
    saveLocation(location) {
        try {
            localStorage.setItem(this.KEYS.LOCATION, JSON.stringify(location));
            return true;
        } catch (e) {
            console.error('Error saving location:', e);
            return false;
        }
    },

    // Get settings from localStorage
    getSettings() {
        const stored = localStorage.getItem(this.KEYS.SETTINGS);
        if (stored) {
            try {
                return JSON.parse(stored);
            } catch (e) {
                console.error('Error parsing settings:', e);
                return this.getDefaultSettings();
            }
        }
        return this.getDefaultSettings();
    },

    // Get default settings
    getDefaultSettings() {
        return {
            theme: 'dark',
            timeFormat: '12',
            units: 'imperial'
        };
    },

    // Save settings to localStorage
    saveSettings(settings) {
        try {
            localStorage.setItem(this.KEYS.SETTINGS, JSON.stringify(settings));
            return true;
        } catch (e) {
            console.error('Error saving settings:', e);
            return false;
        }
    },

    // Get saved locations
    getSavedLocations() {
        const stored = localStorage.getItem(this.KEYS.SAVED_LOCATIONS);
        if (stored) {
            try {
                return JSON.parse(stored);
            } catch (e) {
                console.error('Error parsing saved locations:', e);
                return [];
            }
        }
        return [];
    },

    // Save a location to saved locations list
    addSavedLocation(location) {
        const locations = this.getSavedLocations();
        // Check if location already exists
        const exists = locations.some(loc => 
            loc.lat === location.lat && loc.lon === location.lon
        );
        if (!exists) {
            locations.push(location);
            try {
                localStorage.setItem(this.KEYS.SAVED_LOCATIONS, JSON.stringify(locations));
                return true;
            } catch (e) {
                console.error('Error saving location:', e);
                return false;
            }
        }
        return true;
    },

    // Clear all data
    clearAll() {
        try {
            localStorage.clear();
            return true;
        } catch (e) {
            console.error('Error clearing storage:', e);
            return false;
        }
    }
};
