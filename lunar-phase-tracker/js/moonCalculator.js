// moonCalculator.js - Calculate moon phase and illumination

const MoonCalculator = {
    // Synodic month (new moon to new moon) in days
    SYNODIC_MONTH: 29.53058867,
    
    // Known new moon reference point (Jan 6, 2000)
    KNOWN_NEW_MOON: new Date(2000, 0, 6, 18, 14, 0),

    // Calculate moon phase for a given date
    calculatePhase(date) {
        const refTime = this.KNOWN_NEW_MOON.getTime();
        const currentTime = date.getTime();
        const daysSinceNew = (currentTime - refTime) / (1000 * 60 * 60 * 24);
        
        // Calculate position in current lunar cycle
        const phase = (daysSinceNew % this.SYNODIC_MONTH) / this.SYNODIC_MONTH;
        
        // Calculate illumination percentage
        const illumination = this.calculateIllumination(phase);
        
        // Get phase name and emoji
        const phaseName = this.getPhaseName(phase);
        const phaseEmoji = this.getPhaseEmoji(phase);
        
        // Calculate age (days since new moon)
        const age = daysSinceNew % this.SYNODIC_MONTH;
        
        return {
            phase: phase,
            illumination: illumination,
            phaseName: phaseName,
            phaseEmoji: phaseEmoji,
            age: age,
            isMajorPhase: this.isMajorPhase(phase)
        };
    },

    // Calculate illumination percentage
    calculateIllumination(phase) {
        // Illumination follows a cosine curve
        const illumination = (1 - Math.cos(phase * 2 * Math.PI)) / 2;
        return Math.round(illumination * 1000) / 10; // Round to 1 decimal
    },

    // Get phase name based on phase value
    getPhaseName(phase) {
        if (phase < 0.033 || phase > 0.967) return 'New Moon';
        if (phase < 0.216) return 'Waxing Crescent';
        if (phase < 0.283) return 'First Quarter';
        if (phase < 0.466) return 'Waxing Gibbous';
        if (phase < 0.533) return 'Full Moon';
        if (phase < 0.716) return 'Waning Gibbous';
        if (phase < 0.783) return 'Last Quarter';
        return 'Waning Crescent';
    },

    // Get phase emoji
    getPhaseEmoji(phase) {
        if (phase < 0.033 || phase > 0.967) return '🌑';
        if (phase < 0.216) return '🌒';
        if (phase < 0.283) return '🌓';
        if (phase < 0.466) return '🌔';
        if (phase < 0.533) return '🌕';
        if (phase < 0.716) return '🌖';
        if (phase < 0.783) return '🌗';
        return '🌘';
    },

    // Check if this is a major phase (new, first quarter, full, last quarter)
    isMajorPhase(phase) {
        const tolerance = 0.02; // About 0.6 days
        return (
            Math.abs(phase) < tolerance || // New moon
            Math.abs(phase - 1) < tolerance || // New moon (end of cycle)
            Math.abs(phase - 0.25) < tolerance || // First quarter
            Math.abs(phase - 0.5) < tolerance || // Full moon
            Math.abs(phase - 0.75) < tolerance // Last quarter
        );
    },

    // Find next major phases
    findNextPhases(date, count = 4) {
        const phases = [];
        const phaseTargets = [
            { value: 0, name: 'New Moon', emoji: '🌑' },
            { value: 0.25, name: 'First Quarter', emoji: '🌓' },
            { value: 0.5, name: 'Full Moon', emoji: '🌕' },
            { value: 0.75, name: 'Last Quarter', emoji: '🌗' }
        ];

        const currentPhase = this.calculatePhase(date);
        const currentValue = currentPhase.phase;

        // Find upcoming phases
        for (let i = 0; i < phaseTargets.length * 2 && phases.length < count; i++) {
            const target = phaseTargets[i % phaseTargets.length];
            
            // Calculate days until this phase
            let daysUntil;
            if (target.value > currentValue) {
                daysUntil = (target.value - currentValue) * this.SYNODIC_MONTH;
            } else {
                daysUntil = (1 - currentValue + target.value) * this.SYNODIC_MONTH;
            }
            
            if (daysUntil > 0.5) { // At least half a day away
                const phaseDate = DateUtils.addDays(date, daysUntil);
                phases.push({
                    name: target.name,
                    emoji: target.emoji,
                    date: phaseDate,
                    daysUntil: Math.round(daysUntil * 10) / 10
                });
            }
        }

        return phases.slice(0, count);
    },

    // Calculate moon distance (approximate)
    calculateDistance(date) {
        // Simplified calculation - actual distance varies due to elliptical orbit
        // Average distance is about 238,855 miles
        const phase = this.calculatePhase(date).phase;
        
        // Distance varies slightly with phase due to orbital mechanics
        const variation = Math.sin(phase * 2 * Math.PI) * 5000;
        const distance = 238855 + variation;
        
        return Math.round(distance);
    },

    // Get special moon name if applicable
    getSpecialMoonName(date) {
        const month = date.getMonth();
        const phaseData = this.calculatePhase(date);
        
        // Only return special names for full moons
        if (phaseData.phaseName !== 'Full Moon') {
            return null;
        }

        const specialNames = [
            'Wolf Moon',
            'Snow Moon',
            'Worm Moon',
            'Pink Moon',
            'Flower Moon',
            'Strawberry Moon',
            'Buck Moon',
            'Sturgeon Moon',
            'Harvest Moon',
            'Hunter\'s Moon',
            'Beaver Moon',
            'Cold Moon'
        ];

        return specialNames[month];
    },

    // Get phase from day in cycle (0-28)
    getPhaseFromDay(day) {
        const phase = day / this.SYNODIC_MONTH;
        return this.calculateIllumination(phase);
    }
};
