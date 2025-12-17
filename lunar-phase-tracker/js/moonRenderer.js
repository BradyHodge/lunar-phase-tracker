// moonRenderer.js - Render moon phases on canvas

const MoonRenderer = {
    // Draw moon phase on canvas
    drawMoon(canvas, illumination, phase) {
        const ctx = canvas.getContext('2d');
        const centerX = canvas.width / 2;
        const centerY = canvas.height / 2;
        const radius = Math.min(canvas.width, canvas.height) / 2 - 10;

        // Clear canvas
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Draw shadow (dark side of moon)
        ctx.fillStyle = '#334155';
        ctx.beginPath();
        ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
        ctx.fill();

        // Determine illumination direction and amount
        const phaseAngle = phase * 2 * Math.PI;
        const isWaxing = phase < 0.5;

        // Draw illuminated part
        ctx.save();
        ctx.fillStyle = '#fef3c7';

        if (illumination < 50) {
            // Crescent moon
            this.drawCrescent(ctx, centerX, centerY, radius, illumination, isWaxing);
        } else {
            // Gibbous or full moon
            this.drawGibbous(ctx, centerX, centerY, radius, illumination, isWaxing);
        }

        ctx.restore();

        // Add subtle glow effect
        this.addGlow(ctx, centerX, centerY, radius, illumination);

        // Add surface details (craters) for realism
        this.addSurfaceDetails(ctx, centerX, centerY, radius, illumination, phase);
    },

    // Draw crescent moon (< 50% illumination)
    drawCrescent(ctx, centerX, centerY, radius, illumination, isWaxing) {
        ctx.beginPath();
        
        if (isWaxing) {
            // Waxing crescent - illuminated on right
            ctx.arc(centerX, centerY, radius, -Math.PI / 2, Math.PI / 2);
            
            // Calculate bulge of crescent
            const bulge = (illumination / 50) * radius * 2;
            const controlX = centerX + bulge - radius;
            
            ctx.quadraticCurveTo(
                controlX, centerY,
                centerX, centerY - radius
            );
        } else {
            // Waning crescent - illuminated on left
            ctx.arc(centerX, centerY, radius, Math.PI / 2, -Math.PI / 2);
            
            const bulge = ((100 - illumination) / 50) * radius * 2;
            const controlX = centerX - bulge + radius;
            
            ctx.quadraticCurveTo(
                controlX, centerY,
                centerX, centerY + radius
            );
        }
        
        ctx.closePath();
        ctx.fill();
    },

    // Draw gibbous or full moon (> 50% illumination)
    drawGibbous(ctx, centerX, centerY, radius, illumination, isWaxing) {
        if (illumination >= 99) {
            // Full moon - draw complete circle
            ctx.beginPath();
            ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
            ctx.fill();
            return;
        }

        ctx.beginPath();
        
        if (isWaxing) {
            // Waxing gibbous
            ctx.arc(centerX, centerY, radius, -Math.PI / 2, Math.PI / 2);
            
            const bulge = ((100 - illumination) / 50) * radius * 2;
            const controlX = centerX - bulge + radius;
            
            ctx.quadraticCurveTo(
                controlX, centerY,
                centerX, centerY - radius
            );
        } else {
            // Waning gibbous
            ctx.arc(centerX, centerY, radius, Math.PI / 2, -Math.PI / 2);
            
            const bulge = (illumination / 50 - 1) * radius * 2;
            const controlX = centerX + bulge + radius;
            
            ctx.quadraticCurveTo(
                controlX, centerY,
                centerX, centerY + radius
            );
        }
        
        ctx.closePath();
        ctx.fill();
    },

    // Add glow effect around moon
    addGlow(ctx, centerX, centerY, radius, illumination) {
        const gradient = ctx.createRadialGradient(
            centerX, centerY, radius,
            centerX, centerY, radius + 30
        );
        
        const glowOpacity = illumination / 300; // Subtle glow
        gradient.addColorStop(0, `rgba(251, 191, 36, ${glowOpacity})`);
        gradient.addColorStop(1, 'rgba(251, 191, 36, 0)');
        
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(centerX, centerY, radius + 30, 0, Math.PI * 2);
        ctx.fill();
    },

    // Add surface details (craters)
    addSurfaceDetails(ctx, centerX, centerY, radius, illumination, phase) {
        if (illumination < 10 || illumination > 90) {
            return; // Don't show details on very dark or very bright moons
        }

        const isWaxing = phase < 0.5;
        const craters = [
            { x: 0.3, y: -0.2, r: 0.15 },
            { x: -0.2, y: 0.3, r: 0.1 },
            { x: 0.1, y: 0.4, r: 0.08 },
            { x: -0.4, y: -0.1, r: 0.12 },
            { x: 0.2, y: 0.1, r: 0.07 }
        ];

        ctx.save();
        
        // Clip to illuminated area
        ctx.beginPath();
        if (illumination < 50) {
            this.drawCrescent(ctx, centerX, centerY, radius, illumination, isWaxing);
        } else {
            this.drawGibbous(ctx, centerX, centerY, radius, illumination, isWaxing);
        }
        ctx.clip();

        // Draw craters
        craters.forEach(crater => {
            const x = centerX + crater.x * radius;
            const y = centerY + crater.y * radius;
            const r = crater.r * radius;

            // Check if crater is in visible area
            const distFromCenter = Math.sqrt(Math.pow(x - centerX, 2) + Math.pow(y - centerY, 2));
            if (distFromCenter + r < radius) {
                ctx.fillStyle = 'rgba(51, 65, 85, 0.3)';
                ctx.beginPath();
                ctx.arc(x, y, r, 0, Math.PI * 2);
                ctx.fill();
            }
        });

        ctx.restore();
    },

    // Draw simplified moon for small preview
    drawSimpleMoon(canvas, illumination) {
        const ctx = canvas.getContext('2d');
        const centerX = canvas.width / 2;
        const centerY = canvas.height / 2;
        const radius = Math.min(canvas.width, canvas.height) / 2 - 5;

        // Clear canvas
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Simple gradient moon
        const gradient = ctx.createRadialGradient(
            centerX - radius * 0.3, centerY - radius * 0.3, radius * 0.1,
            centerX, centerY, radius
        );

        const brightness = illumination / 100;
        gradient.addColorStop(0, `rgba(254, 243, 199, ${brightness})`);
        gradient.addColorStop(1, `rgba(51, 65, 85, ${1 - brightness})`);

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
        ctx.fill();

        // Add glow
        const glowGradient = ctx.createRadialGradient(
            centerX, centerY, radius,
            centerX, centerY, radius + 20
        );
        glowGradient.addColorStop(0, `rgba(251, 191, 36, ${brightness * 0.3})`);
        glowGradient.addColorStop(1, 'rgba(251, 191, 36, 0)');
        
        ctx.fillStyle = glowGradient;
        ctx.beginPath();
        ctx.arc(centerX, centerY, radius + 20, 0, Math.PI * 2);
        ctx.fill();
    }
};
