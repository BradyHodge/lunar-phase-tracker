// calendarGenerator.js - Generate calendar with moon phases

const CalendarGenerator = {
    currentMonth: new Date().getMonth(),
    currentYear: new Date().getFullYear(),

    // Generate calendar for a specific month
    generateCalendar(year, month) {
        this.currentMonth = month;
        this.currentYear = year;

        const firstDay = DateUtils.getFirstDayOfMonth(year, month);
        const daysInMonth = DateUtils.getDaysInMonth(year, month);
        const today = new Date();

        const calendarGrid = document.getElementById('calendarGrid');
        calendarGrid.innerHTML = '';

        // Add day headers
        const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
        dayNames.forEach(day => {
            const header = document.createElement('div');
            header.className = 'day-header';
            header.textContent = day;
            calendarGrid.appendChild(header);
        });

        // Add empty cells for days before month starts
        for (let i = 0; i < firstDay; i++) {
            const emptyCell = document.createElement('div');
            emptyCell.className = 'day-cell empty';
            calendarGrid.appendChild(emptyCell);
        }

        // Add days of the month
        for (let day = 1; day <= daysInMonth; day++) {
            const date = new Date(year, month, day);
            const phaseData = MoonCalculator.calculatePhase(date);

            const dayCell = document.createElement('div');
            dayCell.className = 'day-cell';
            
            // Highlight major phases
            if (phaseData.isMajorPhase) {
                dayCell.classList.add('major-phase');
            }

            // Highlight today
            if (DateUtils.isSameDay(date, today)) {
                dayCell.style.background = 'rgba(99, 102, 241, 0.2)';
            }

            // Day number
            const dayNumber = document.createElement('div');
            dayNumber.className = 'day-number';
            dayNumber.textContent = day;

            // Phase emoji
            const dayPhase = document.createElement('div');
            dayPhase.className = 'day-phase';
            dayPhase.textContent = phaseData.phaseEmoji;

            dayCell.appendChild(dayNumber);
            dayCell.appendChild(dayPhase);

            // Add click event to show details
            dayCell.addEventListener('click', () => {
                this.showDayDetails(date, phaseData);
            });

            calendarGrid.appendChild(dayCell);
        }

        // Update month name
        const monthName = document.getElementById('monthName');
        if (monthName) {
            monthName.textContent = `${DateUtils.getMonthName(new Date(year, month))} ${year}`;
        }
    },

    // Navigate to previous month
    previousMonth() {
        this.currentMonth--;
        if (this.currentMonth < 0) {
            this.currentMonth = 11;
            this.currentYear--;
        }
        this.generateCalendar(this.currentYear, this.currentMonth);
    },

    // Navigate to next month
    nextMonth() {
        this.currentMonth++;
        if (this.currentMonth > 11) {
            this.currentMonth = 0;
            this.currentYear++;
        }
        this.generateCalendar(this.currentYear, this.currentMonth);
    },

    // Show day details modal
    showDayDetails(date, phaseData) {
        const modal = document.getElementById('dayDetailsModal');
        const modalDate = document.getElementById('modalDate');
        const modalPhase = document.getElementById('modalPhase');
        const modalIllumination = document.getElementById('modalIllumination');
        const modalAge = document.getElementById('modalAge');
        const modalPhotoTips = document.getElementById('modalPhotoTips');
        const modalEducation = document.getElementById('modalEducation');

        // Set date
        modalDate.textContent = DateUtils.formatDate(date);

        // Set phase info
        const specialName = MoonCalculator.getSpecialMoonName(date);
        modalPhase.innerHTML = `${phaseData.phaseEmoji} ${phaseData.phaseName}${specialName ? ` (${specialName})` : ''}`;
        modalIllumination.textContent = `${phaseData.illumination}%`;
        modalAge.textContent = `${Math.round(phaseData.age * 10) / 10} days`;

        // Draw moon in modal
        const modalCanvas = document.getElementById('modalMoonCanvas');
        if (modalCanvas) {
            MoonRenderer.drawMoon(modalCanvas, phaseData.illumination, phaseData.phase);
        }

        // Set photography tips
        modalPhotoTips.textContent = this.getPhotographyTips(phaseData.phaseName);

        // Set educational content
        modalEducation.textContent = this.getEducationalContent(phaseData.phaseName);

        // Show modal
        modal.classList.add('active');
    },

    // Get photography tips for phase
    getPhotographyTips(phaseName) {
        const tips = {
            'New Moon': 'The new moon is invisible, making it perfect for astrophotography of stars and galaxies. Use long exposures and a tripod to capture the night sky without moonlight interference.',
            'Waxing Crescent': 'The thin crescent is best photographed just after sunset. Use a telephoto lens and look for the subtle earthshine on the dark portion of the moon.',
            'First Quarter': 'Half-illuminated moon shows excellent detail along the terminator. Use ISO 100-200, f/8-11, and 1/125s for sharp crater details.',
            'Waxing Gibbous': 'Great phase for detailed lunar photography. The shadows along the terminator reveal dramatic topography. Try different exposures to capture surface detail.',
            'Full Moon': 'Full moons are very bright! Use ISO 100, f/11, and 1/125-1/250s as starting points. The moon appears flat but is stunning with the right composition.',
            'Waning Gibbous': 'Similar to waxing gibbous but rises later. Perfect for early morning photography. Capture it with foreground elements for compelling compositions.',
            'Last Quarter': 'Rises around midnight, sets at noon. Great for morning photography. The terminator shows excellent crater detail on the opposite side from first quarter.',
            'Waning Crescent': 'Best viewed before sunrise in the eastern sky. Often appears with Venus (the morning star). Use a telephoto lens to capture the delicate crescent.'
        };
        return tips[phaseName] || 'Experiment with different camera settings to capture the moon\'s beauty!';
    },

    // Get educational content for phase
    getEducationalContent(phaseName) {
        const education = {
            'New Moon': 'During a new moon, the moon is positioned between Earth and the Sun, with its illuminated side facing away from us. This is the start of the lunar cycle and the best time for observing deep-sky objects.',
            'Waxing Crescent': 'As the moon moves in its orbit, we begin to see a small portion of its illuminated side. "Waxing" means growing. The term "crescent" refers to the curved shape, like a croissant.',
            'First Quarter': 'Despite being called a "quarter," we see half the moon illuminated. It\'s called first quarter because the moon has completed one-quarter of its orbit around Earth since the new moon.',
            'Waxing Gibbous': 'More than half the moon is now illuminated. "Gibbous" comes from Latin meaning "hump." This phase shows excellent detail as the terminator (shadow line) creates dramatic relief.',
            'Full Moon': 'The entire face of the moon is illuminated as Earth sits between the Sun and Moon. Each full moon has traditional names based on the season: Harvest Moon, Hunter\'s Moon, Snow Moon, etc.',
            'Waning Gibbous': 'After the full moon, the illuminated portion begins to shrink. "Waning" means decreasing. The moon rises later each night and is visible well into the morning.',
            'Last Quarter': 'The moon has completed three-quarters of its orbit. Half the moon is illuminated, but it\'s the opposite half from the first quarter. It rises around midnight.',
            'Waning Crescent': 'The final phase before returning to new moon. Only a thin sliver remains visible. This delicate crescent is best seen in the pre-dawn sky.'
        };
        return education[phaseName] || 'The moon\'s phases result from its orbit around Earth and the changing angles of sunlight hitting its surface.';
    },

    // Initialize calendar
    initialize() {
        const today = new Date();
        this.generateCalendar(today.getFullYear(), today.getMonth());

        // Set up navigation buttons
        const prevBtn = document.getElementById('prevMonthBtn');
        const nextBtn = document.getElementById('nextMonthBtn');

        if (prevBtn) {
            prevBtn.addEventListener('click', () => this.previousMonth());
        }

        if (nextBtn) {
            nextBtn.addEventListener('click', () => this.nextMonth());
        }
    }
};
