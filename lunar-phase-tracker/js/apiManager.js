// apiManager.js - Handle external API calls

const APIManager = {
    // Cache for API results
    cache: new Map(),
    
    // Get moonrise and moonset times
    async getMoonTimes(lat, lon, date) {
        const dateStr = date.toISOString().split('T')[0];
        const cacheKey = `moontimes_${lat}_${lon}_${dateStr}`;
        
        // Check cache first
        if (this.cache.has(cacheKey)) {
            return this.cache.get(cacheKey);
        }

        try {
            // Using sunrise-sunset.org API for moon times
            // Note: This is a simplified version. In production, you'd want to use a proper astronomy API
            const response = await fetch(
                `https://api.sunrise-sunset.org/json?lat=${lat}&lng=${lon}&date=${dateStr}&formatted=0`
            );
            
            if (!response.ok) {
                throw new Error('API request failed');
            }

            const data = await response.json();
            
            // Calculate approximate moon times based on sun times
            // (In a real app, you'd use a dedicated moon API)
            const moonData = this.calculateApproximateMoonTimes(date, lat, lon);
            
            // Cache the result
            this.cache.set(cacheKey, moonData);
            
            return moonData;
        } catch (error) {
            console.error('Error fetching moon times:', error);
            // Return approximate times on error
            return this.calculateApproximateMoonTimes(date, lat, lon);
        }
    },

    // Calculate approximate moon times (simplified)
    calculateApproximateMoonTimes(date, lat, lon) {
        const phaseData = MoonCalculator.calculatePhase(date);
        const phase = phaseData.phase;
        
        // Moon rises approximately 50 minutes later each day
        // At new moon, it rises/sets with the sun
        // At full moon, it rises at sunset and sets at sunrise
        
        const baseRise = 6; // 6 AM for new moon
        const baseSet = 18; // 6 PM for new moon
        
        // Adjust based on phase
        const phaseHours = phase * 24;
        
        const riseHour = (baseRise + phaseHours) % 24;
        const setHour = (baseSet + phaseHours) % 24;
        
        const moonrise = new Date(date);
        moonrise.setHours(Math.floor(riseHour), (riseHour % 1) * 60, 0);
        
        const moonset = new Date(date);
        moonset.setHours(Math.floor(setHour), (setHour % 1) * 60, 0);
        
        // If moonset is before moonrise, add a day
        if (moonset < moonrise) {
            moonset.setDate(moonset.getDate() + 1);
        }
        
        return {
            moonrise: moonrise,
            moonset: moonset,
            isApproximate: true
        };
    },

    // Get current location using IP geolocation
    async getCurrentLocation() {
        const cacheKey = 'current_location';
        
        // Check cache
        if (this.cache.has(cacheKey)) {
            const cached = this.cache.get(cacheKey);
            const age = Date.now() - cached.timestamp;
            // Cache for 1 hour
            if (age < 3600000) {
                return cached.data;
            }
        }

        try {
            // Try browser geolocation first
            if (navigator.geolocation) {
                return new Promise((resolve, reject) => {
                    navigator.geolocation.getCurrentPosition(
                        (position) => {
                            const location = {
                                lat: position.coords.latitude,
                                lon: position.coords.longitude,
                                name: 'Current Location'
                            };
                            
                            // Cache the result
                            this.cache.set(cacheKey, {
                                data: location,
                                timestamp: Date.now()
                            });
                            
                            resolve(location);
                        },
                        (error) => {
                            console.log('Geolocation error, using default location');
                            resolve(this.getDefaultLocation());
                        },
                        {
                            timeout: 5000,
                            enableHighAccuracy: false
                        }
                    );
                });
            } else {
                return this.getDefaultLocation();
            }
        } catch (error) {
            console.error('Error getting location:', error);
            return this.getDefaultLocation();
        }
    },

    // Get default location (Rexburg, Idaho)
    getDefaultLocation() {
        return {
            lat: 43.8261,
            lon: -111.7897,
            name: 'Rexburg, Idaho'
        };
    },

    // Clear cache
    clearCache() {
        this.cache.clear();
    }
};
