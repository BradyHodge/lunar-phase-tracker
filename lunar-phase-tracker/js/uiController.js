// uiController.js - Manage UI and view switching

const UIController = {
    currentView: 'dashboard',
    settings: null,

    // Initialize UI
    initialize() {
        this.settings = StorageManager.getSettings();
        this.applySettings();
        this.setupEventListeners();
        this.setupModalListeners();
    },

    // Apply saved settings
    applySettings() {
        // Apply theme
        if (this.settings.theme === 'light') {
            document.body.classList.add('light-theme');
        }

        // Apply theme to radio buttons
        const themeRadios = document.getElementsByName('theme');
        themeRadios.forEach(radio => {
            if (radio.value === this.settings.theme) {
                radio.checked = true;
            }
        });

        // Apply time format
        const timeRadios = document.getElementsByName('timeFormat');
        timeRadios.forEach(radio => {
            if (radio.value === this.settings.timeFormat) {
                radio.checked = true;
            }
        });

        // Apply units
        const unitRadios = document.getElementsByName('units');
        unitRadios.forEach(radio => {
            if (radio.value === this.settings.units) {
                radio.checked = true;
            }
        });
    },

    // Setup event listeners
    setupEventListeners() {
        // View navigation buttons
        document.getElementById('viewCalendarBtn')?.addEventListener('click', () => {
            this.showView('calendar');
            CalendarGenerator.initialize();
        });

        document.getElementById('learnMoreBtn')?.addEventListener('click', () => {
            this.showView('educational');
            this.loadEducationalContent('phases');
        });

        document.getElementById('viewTimelineBtn')?.addEventListener('click', () => {
            this.showView('timeline');
            this.initializeTimeline();
        });

        document.getElementById('settingsBtn')?.addEventListener('click', () => {
            this.showView('settings');
            this.updateSettingsDisplay();
        });

        // Back buttons
        const backButtons = document.querySelectorAll('.back-btn[data-view]');
        backButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const view = btn.getAttribute('data-view');
                this.showView(view);
            });
        });

        // Settings buttons
        document.getElementById('useCurrentLocationBtn')?.addEventListener('click', () => {
            this.useCurrentLocation();
        });

        document.getElementById('manualLocationBtn')?.addEventListener('click', () => {
            this.showLocationModal();
        });

        document.getElementById('saveSettingsBtn')?.addEventListener('click', () => {
            this.saveSettings();
        });

        document.getElementById('changeLocationBtn')?.addEventListener('click', () => {
            this.showLocationModal();
        });

        // Tab switching
        const tabs = document.querySelectorAll('.tab[data-tab]');
        tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                const tabName = tab.getAttribute('data-tab');
                this.switchTab(tabName);
            });
        });

        // Timeline slider
        const slider = document.getElementById('lunarSlider');
        if (slider) {
            slider.addEventListener('input', (e) => {
                this.updateTimelinePreview(parseFloat(e.target.value));
            });
        }
    },

    // Setup modal event listeners
    setupModalListeners() {
        // Day details modal
        document.getElementById('closeModalBtn')?.addEventListener('click', () => {
            this.closeModal('dayDetailsModal');
        });

        document.getElementById('closeModalBtnX')?.addEventListener('click', () => {
            this.closeModal('dayDetailsModal');
        });

        // Location modal
        document.getElementById('closeLocationModal')?.addEventListener('click', () => {
            this.closeModal('locationModal');
        });

        document.getElementById('cancelLocationBtn')?.addEventListener('click', () => {
            this.closeModal('locationModal');
        });

        document.getElementById('saveLocationBtn')?.addEventListener('click', () => {
            this.saveLocation();
        });

        // Close modals on background click
        const modals = document.querySelectorAll('.modal');
        modals.forEach(modal => {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    modal.classList.remove('active');
                }
            });
        });
    },

    // Show a specific view
    showView(viewName) {
        // Hide all views
        const views = document.querySelectorAll('.view');
        views.forEach(view => view.classList.remove('active'));

        // Show selected view
        const view = document.getElementById(`${viewName}View`);
        if (view) {
            view.classList.add('active');
            this.currentView = viewName;
        }
    },

    // Switch educational tabs
    switchTab(tabName) {
        // Update tab buttons
        const tabs = document.querySelectorAll('.tab');
        tabs.forEach(tab => {
            tab.classList.remove('active');
            if (tab.getAttribute('data-tab') === tabName) {
                tab.classList.add('active');
            }
        });

        // Load content
        this.loadEducationalContent(tabName);
    },

    // Load educational content
    loadEducationalContent(tabName) {
        const content = document.getElementById('tabContent');
        if (!content) return;

        const contents = {
            'phases': this.getPhaseContent(),
            'facts': this.getFactsContent(),
            'mythology': this.getMythologyContent()
        };

        content.innerHTML = contents[tabName] || contents['phases'];
    },

    // Get phase educational content
    getPhaseContent() {
        return `
            <div class="content-section">
                <h2>Understanding Moon Phases</h2>
                <p class="intro-text">
                    The moon doesn't produce its own light - it reflects sunlight. As it orbits Earth, 
                    we see different amounts of its illuminated half. This creates the beautiful cycle of 
                    phases that repeats approximately every 29.5 days.
                </p>

                <div class="phase-explanation">
                    <h3>🌑 New Moon <span style="font-size: 0.875rem; color: #fbbf24;">(0% illumination)</span></h3>
                    <p>The moon is positioned between Earth and the Sun. The illuminated side faces away from us, making the moon nearly invisible. Best time for stargazing!</p>
                </div>

                <div class="phase-explanation">
                    <h3>🌒 Waxing Crescent <span style="font-size: 0.875rem; color: #fbbf24;">(1-49%)</span></h3>
                    <p>A sliver of light appears on the right side and grows each night. You may see earthshine - sunlight reflected off Earth onto the moon's dark portion.</p>
                </div>

                <div class="phase-explanation">
                    <h3>🌓 First Quarter <span style="font-size: 0.875rem; color: #fbbf24;">(50%)</span></h3>
                    <p>Half the moon is illuminated. Despite the name "quarter," we see half of the moon's face lit up. The moon has completed one-quarter of its orbit.</p>
                </div>

                <div class="phase-explanation">
                    <h3>🌔 Waxing Gibbous <span style="font-size: 0.875rem; color: #fbbf24;">(51-99%)</span></h3>
                    <p>More than half is illuminated. "Gibbous" means hump. Great time for observation as shadows reveal craters and mountains along the terminator.</p>
                </div>

                <div class="phase-explanation">
                    <h3>🌕 Full Moon <span style="font-size: 0.875rem; color: #fbbf24;">(100%)</span></h3>
                    <p>The entire face is illuminated as Earth is between the Sun and moon. Each full moon has traditional names like Harvest Moon or Wolf Moon.</p>
                </div>

                <div class="phase-explanation">
                    <h3>🌖 Waning Gibbous <span style="font-size: 0.875rem; color: #fbbf24;">(99-51%)</span></h3>
                    <p>After full moon, illumination decreases. "Waning" means shrinking. The moon rises later each night and is visible in the morning sky.</p>
                </div>

                <div class="phase-explanation">
                    <h3>🌗 Last Quarter <span style="font-size: 0.875rem; color: #fbbf24;">(50%)</span></h3>
                    <p>Half illuminated again, but the opposite half. The moon has completed three-quarters of its orbit and rises around midnight.</p>
                </div>

                <div class="phase-explanation">
                    <h3>🌘 Waning Crescent <span style="font-size: 0.875rem; color: #fbbf24;">(49-1%)</span></h3>
                    <p>A thin sliver remains on the left, visible before sunrise. The cycle is nearly complete, preparing to return to new moon.</p>
                </div>
            </div>
        `;
    },

    // Get facts content
    getFactsContent() {
        return `
            <div class="content-section">
                <h2>Fascinating Moon Facts</h2>
                <p class="intro-text">
                    Our moon is Earth's only natural satellite and has fascinated humanity for millennia.
                </p>

                <div class="phase-explanation">
                    <h3>🌍 Size and Distance</h3>
                    <p>The moon is about 238,855 miles (384,400 km) from Earth on average. It's about 1/4 the diameter of Earth, making it the fifth-largest moon in our solar system.</p>
                </div>

                <div class="phase-explanation">
                    <h3>🔄 Synchronous Rotation</h3>
                    <p>The same side of the moon always faces Earth due to tidal locking. This means the moon rotates once on its axis in the same time it takes to orbit Earth (about 27.3 days).</p>
                </div>

                <div class="phase-explanation">
                    <h3>🌊 Tidal Effects</h3>
                    <p>The moon's gravity causes Earth's tides. The gravitational pull creates bulges in Earth's oceans, resulting in high and low tides twice daily.</p>
                </div>

                <div class="phase-explanation">
                    <h3>👣 Human Exploration</h3>
                    <p>Twelve people have walked on the moon between 1969 and 1972 during NASA's Apollo missions. The first person was Neil Armstrong on July 20, 1969.</p>
                </div>

                <div class="phase-explanation">
                    <h3>📏 Moving Away</h3>
                    <p>The moon is slowly moving away from Earth at a rate of about 1.5 inches (3.8 cm) per year. This gradual drift affects the length of our days.</p>
                </div>

                <div class="phase-explanation">
                    <h3>🌡️ Extreme Temperatures</h3>
                    <p>Without an atmosphere, the moon experiences extreme temperature variations - from 260°F (127°C) in sunlight to -280°F (-173°C) in darkness.</p>
                </div>
            </div>
        `;
    },

    // Get mythology content
    getMythologyContent() {
        return `
            <div class="content-section">
                <h2>Moon in Mythology and Culture</h2>
                <p class="intro-text">
                    Throughout history, cultures worldwide have woven rich mythologies and traditions around the moon.
                </p>

                <div class="phase-explanation">
                    <h3>🏛️ Greek and Roman Mythology</h3>
                    <p>In Greek mythology, Selene was the goddess of the moon, while the Romans knew her as Luna. Artemis (Diana in Roman) was also associated with the moon as a huntress goddess.</p>
                </div>

                <div class="phase-explanation">
                    <h3>🌾 Harvest Moon</h3>
                    <p>The full moon closest to the autumn equinox is called the Harvest Moon. It rises at nearly the same time for several nights, providing extra light for farmers harvesting crops.</p>
                </div>

                <div class="phase-explanation">
                    <h3>🐺 Native American Traditions</h3>
                    <p>Many Native American tribes gave each month's full moon descriptive names: Wolf Moon (January), Snow Moon (February), Worm Moon (March), and so on.</p>
                </div>

                <div class="phase-explanation">
                    <h3>🏮 Mid-Autumn Festival</h3>
                    <p>In Chinese culture, the Mid-Autumn Festival celebrates the full moon with mooncakes and lanterns. The legend of Chang'e, who lives on the moon, is central to this celebration.</p>
                </div>

                <div class="phase-explanation">
                    <h3>🌙 Islamic Calendar</h3>
                    <p>The Islamic calendar is lunar-based, with each month beginning at the first sighting of the crescent moon. The month of Ramadan is determined by the moon's phases.</p>
                </div>

                <div class="phase-explanation">
                    <h3>🔮 Folklore and Superstitions</h3>
                    <p>Many cultures believed the full moon affected human behavior, leading to the term "lunatic." While scientific evidence doesn't support this, the cultural impact remains significant.</p>
                </div>
            </div>
        `;
    },

    // Initialize timeline
    initializeTimeline() {
        const today = new Date();
        const phaseData = MoonCalculator.calculatePhase(today);
        
        // Update progress bar
        const progressFill = document.getElementById('progressFill');
        if (progressFill) {
            progressFill.style.width = `${(phaseData.phase * 100)}%`;
        }

        // Update phase transition text
        const phaseTransition = document.getElementById('phaseTransition');
        if (phaseTransition) {
            const nextPhases = MoonCalculator.findNextPhases(today, 1);
            if (nextPhases.length > 0) {
                phaseTransition.textContent = `${phaseData.phaseName} → ${nextPhases[0].name} in ${nextPhases[0].daysUntil} days`;
            }
        }

        // Initialize slider
        const slider = document.getElementById('lunarSlider');
        if (slider) {
            slider.value = phaseData.age;
            this.updateTimelinePreview(phaseData.age);
        }

        // Generate phase icons
        this.generatePhaseIcons(phaseData.age);
    },

    // Generate phase icons for timeline
    generatePhaseIcons(currentDay) {
        const container = document.getElementById('phaseIcons');
        if (!container) return;

        container.innerHTML = '';
        
        const phases = [
            { day: 0, emoji: '🌑', name: 'New Moon' },
            { day: 3.5, emoji: '🌒', name: 'Waxing Crescent' },
            { day: 7, emoji: '🌓', name: 'First Quarter' },
            { day: 10.5, emoji: '🌔', name: 'Waxing Gibbous' },
            { day: 14, emoji: '🌕', name: 'Full Moon' },
            { day: 17.5, emoji: '🌖', name: 'Waning Gibbous' },
            { day: 21, emoji: '🌗', name: 'Last Quarter' },
            { day: 24.5, emoji: '🌘', name: 'Waning Crescent' },
            { day: 28, emoji: '🌑', name: 'New Moon' }
        ];

        phases.forEach(phase => {
            const item = document.createElement('div');
            item.className = 'phase-icon-item';
            
            if (Math.abs(currentDay - phase.day) < 2) {
                item.classList.add('current');
            }

            item.innerHTML = `
                <div class="phase-icon">${phase.emoji}</div>
                <div class="phase-label">Day</div>
                <div class="phase-day">${phase.day}</div>
            `;

            container.appendChild(item);
        });
    },

    // Update timeline preview
    updateTimelinePreview(day) {
        const illumination = MoonCalculator.getPhaseFromDay(day);
        const phase = day / MoonCalculator.SYNODIC_MONTH;
        const phaseName = MoonCalculator.getPhaseName(phase);

        // Update preview canvas
        const canvas = document.getElementById('previewCanvas');
        if (canvas) {
            MoonRenderer.drawSimpleMoon(canvas, illumination);
        }

        // Update preview text
        const previewDay = document.getElementById('previewDay');
        const previewIllumination = document.getElementById('previewIllumination');

        if (previewDay) {
            previewDay.textContent = `Day ${Math.round(day * 10) / 10}: ${phaseName}`;
        }

        if (previewIllumination) {
            previewIllumination.textContent = `${Math.round(illumination)}% Illuminated`;
        }
    },

    // Show location modal
    showLocationModal() {
        const modal = document.getElementById('locationModal');
        modal.classList.add('active');
    },

    // Save location from modal
    saveLocation() {
        const city = document.getElementById('cityInput').value;
        const lat = document.getElementById('latInput').value;
        const lon = document.getElementById('lonInput').value;

        if (lat && lon) {
            LocationManager.setLocation(lat, lon, city || null);
            this.closeModal('locationModal');
            // Refresh the dashboard
            window.location.reload();
        } else {
            alert('Please enter valid coordinates');
        }
    },

    // Use current location
    async useCurrentLocation() {
        const spinner = document.getElementById('loadingSpinner');
        spinner.classList.add('active');

        try {
            await LocationManager.useCurrentLocation();
            this.updateSettingsDisplay();
            spinner.classList.remove('active');
        } catch (error) {
            console.error('Error getting location:', error);
            spinner.classList.remove('active');
            alert('Could not get current location');
        }
    },

    // Update settings display
    updateSettingsDisplay() {
        const location = LocationManager.getLocation();
        
        const locationName = document.getElementById('settingsLocationName');
        const coordinates = document.getElementById('settingsCoordinates');

        if (locationName) {
            locationName.textContent = LocationManager.formatLocation(location);
        }

        if (coordinates) {
            coordinates.textContent = LocationManager.formatCoordinates(location);
        }
    },

    // Save settings
    saveSettings() {
        const theme = document.querySelector('input[name="theme"]:checked').value;
        const timeFormat = document.querySelector('input[name="timeFormat"]:checked').value;
        const units = document.querySelector('input[name="units"]:checked').value;

        const settings = {
            theme: theme,
            timeFormat: timeFormat,
            units: units
        };

        StorageManager.saveSettings(settings);
        this.settings = settings;
        
        // Apply theme
        if (theme === 'light') {
            document.body.classList.add('light-theme');
        } else {
            document.body.classList.remove('light-theme');
        }

        alert('Settings saved successfully!');
    },

    // Close modal
    closeModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.remove('active');
        }
    }
};
