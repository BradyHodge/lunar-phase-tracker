// dateUtils.js - Date utility functions

const DateUtils = {
    // Format date to readable string
    formatDate(date, format = 'long') {
        const options = format === 'long' 
            ? { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }
            : { year: 'numeric', month: 'short', day: 'numeric' };
        
        return date.toLocaleDateString('en-US', options);
    },

    // Format time
    formatTime(date, format24 = false) {
        const hours = date.getHours();
        const minutes = date.getMinutes();
        
        if (format24) {
            return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
        } else {
            const period = hours >= 12 ? 'PM' : 'AM';
            const hours12 = hours % 12 || 12;
            return `${hours12}:${minutes.toString().padStart(2, '0')} ${period}`;
        }
    },

    // Get month name
    getMonthName(date) {
        const months = [
            'January', 'February', 'March', 'April', 'May', 'June',
            'July', 'August', 'September', 'October', 'November', 'December'
        ];
        return months[date.getMonth()];
    },

    // Get number of days in month
    getDaysInMonth(year, month) {
        return new Date(year, month + 1, 0).getDate();
    },

    // Get first day of month (0 = Sunday, 6 = Saturday)
    getFirstDayOfMonth(year, month) {
        return new Date(year, month, 1).getDay();
    },

    // Add days to a date
    addDays(date, days) {
        const result = new Date(date);
        result.setDate(result.getDate() + days);
        return result;
    },

    // Get Julian Date (needed for moon calculations)
    getJulianDate(date) {
        const time = date.getTime();
        return (time / 86400000) + 2440587.5;
    },

    // Check if two dates are the same day
    isSameDay(date1, date2) {
        return date1.getFullYear() === date2.getFullYear() &&
               date1.getMonth() === date2.getMonth() &&
               date1.getDate() === date2.getDate();
    },

    // Get date from year, month, day
    createDate(year, month, day) {
        return new Date(year, month, day);
    },

    // Get current date without time
    getToday() {
        const now = new Date();
        return new Date(now.getFullYear(), now.getMonth(), now.getDate());
    }
};
