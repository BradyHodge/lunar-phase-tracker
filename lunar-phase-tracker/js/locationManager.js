// locationManager.js - Manage user location

const LocationManager = {
    currentLocation: null,

    // Initialize location
    async initialize() {
        // Try to get saved location
        const saved = StorageManager.getLocation();
        if (saved) {
            this.currentLocation = saved;
            return saved;
        }

        // Otherwise, get current location from API
        const location = await APIManager.getCurrentLocation();
        this.currentLocation = location;
        StorageManager.saveLocation(location);
        return location;
    },

    // Get current location
    getLocation() {
        return this.currentLocation;
    },

    // Set location manually
    setLocation(lat, lon, name) {
        const location = {
            lat: parseFloat(lat),
            lon: parseFloat(lon),
            name: name || `${lat.toFixed(4)}, ${lon.toFixed(4)}`
        };

        this.currentLocation = location;
        StorageManager.saveLocation(location);
        StorageManager.addSavedLocation(location);

        return location;
    },

    // Use device's current location
    async useCurrentLocation() {
        const location = await APIManager.getCurrentLocation();
        this.currentLocation = location;
        StorageManager.saveLocation(location);
        return location;
    },

    // Geocode location name to coordinates (simplified)
    async geocodeLocation(locationName) {
        // In a real app, you'd use a geocoding API like Google Maps or OpenStreetMap
        // For this demo, we'll use some common locations
        const knownLocations = {
            'rexburg': { lat: 43.8261, lon: -111.7897, name: 'Rexburg, Idaho' },
            'new york': { lat: 40.7128, lon: -74.0060, name: 'New York, NY' },
            'los angeles': { lat: 34.0522, lon: -118.2437, name: 'Los Angeles, CA' },
            'chicago': { lat: 41.8781, lon: -87.6298, name: 'Chicago, IL' },
            'london': { lat: 51.5074, lon: -0.1278, name: 'London, UK' },
            'paris': { lat: 48.8566, lon: 2.3522, name: 'Paris, France' },
            'tokyo': { lat: 35.6762, lon: 139.6503, name: 'Tokyo, Japan' },
            'sydney': { lat: -33.8688, lon: 151.2093, name: 'Sydney, Australia' }
        };

        const searchKey = locationName.toLowerCase();
        for (const [key, value] of Object.entries(knownLocations)) {
            if (searchKey.includes(key)) {
                return value;
            }
        }

        return null;
    },

    // Format location for display
    formatLocation(location) {
        if (!location) return 'Unknown Location';
        return location.name || `${location.lat.toFixed(4)}, ${location.lon.toFixed(4)}`;
    },

    // Format coordinates
    formatCoordinates(location) {
        if (!location) return '';
        const lat = location.lat >= 0 ? `${location.lat.toFixed(4)}°N` : `${Math.abs(location.lat).toFixed(4)}°S`;
        const lon = location.lon >= 0 ? `${location.lon.toFixed(4)}°E` : `${Math.abs(location.lon).toFixed(4)}°W`;
        return `Lat: ${lat}  Lon: ${lon}`;
    }
};
