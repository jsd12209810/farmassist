import { getWeatherForecast } from './weatherService.js';

/**
 * Generate watering schedule based on weather forecast and crop requirements
 */
export const generateWateringSchedule = async (crop, latitude, longitude, sowingDate) => {
    try {
        // Get 7-day weather forecast
        const forecastResult = await getWeatherForecast(latitude, longitude, 7);

        if (!forecastResult.success) {
            return {
                success: false,
                message: 'Failed to get weather forecast'
            };
        }

        const forecast = forecastResult.data.forecast;
        const schedule = [];
        const baseFrequency = crop.wateringFrequency; // Days between watering

        // Determine water requirement multiplier
        const waterMultiplier = {
            'Low': 1.5,
            'Medium': 1.0,
            'High': 0.7
        }[crop.waterRequirement] || 1.0;

        let lastWateringDate = new Date(sowingDate);

        forecast.forEach((day, index) => {
            const daysSinceLastWatering = Math.floor((day.date - lastWateringDate) / (1000 * 60 * 60 * 24));

            // Calculate if watering is needed
            const needsWatering = shouldWater(
                daysSinceLastWatering,
                baseFrequency * waterMultiplier,
                day.totalRainfall,
                day.avgTemperature,
                day.avgHumidity,
                crop
            );

            schedule.push({
                date: day.date,
                recommended: needsWatering.recommended,
                weatherCondition: day.weather,
                rainfall: day.totalRainfall,
                temperature: day.avgTemperature,
                humidity: day.avgHumidity,
                reason: needsWatering.reason,
                watered: false
            });

            if (needsWatering.recommended) {
                lastWateringDate = day.date;
            }
        });

        return {
            success: true,
            data: {
                schedule: schedule,
                summary: generateScheduleSummary(schedule),
                tips: getWateringTips(crop, forecast)
            }
        };
    } catch (error) {
        console.error('Watering schedule generation error:', error);
        return {
            success: false,
            message: 'Failed to generate watering schedule',
            error: error.message
        };
    }
};

/**
 * Determine if watering is needed based on multiple factors
 */
const shouldWater = (daysSinceLastWatering, baseFrequency, rainfall, temperature, humidity, crop) => {
    // If it rained significantly, no need to water
    if (rainfall > 5) {
        return {
            recommended: false,
            reason: `Natural rainfall (${rainfall.toFixed(1)}mm) is sufficient`
        };
    }

    // If it's been long enough since last watering
    if (daysSinceLastWatering >= baseFrequency) {
        // Check temperature and humidity
        if (temperature > crop.optimalConditions.temperature.max + 5) {
            return {
                recommended: true,
                reason: `High temperature (${temperature.toFixed(1)}°C) increases water need`
            };
        }

        if (humidity < 40) {
            return {
                recommended: true,
                reason: `Low humidity (${humidity}%) increases evaporation`
            };
        }

        return {
            recommended: true,
            reason: `Regular watering schedule (every ${Math.round(baseFrequency)} days)`
        };
    }

    // Check for extreme conditions that require early watering
    if (temperature > crop.optimalConditions.temperature.max + 8 && humidity < 30) {
        return {
            recommended: true,
            reason: 'Extreme heat and low humidity require extra watering'
        };
    }

    return {
        recommended: false,
        reason: 'Soil moisture should be adequate'
    };
};

/**
 * Generate summary of watering schedule
 */
const generateScheduleSummary = (schedule) => {
    const wateringDays = schedule.filter(day => day.recommended).length;
    const rainyDays = schedule.filter(day => day.rainfall > 2).length;

    return {
        totalDays: schedule.length,
        wateringDaysRecommended: wateringDays,
        rainyDays: rainyDays,
        message: `Water on ${wateringDays} out of ${schedule.length} days. ${rainyDays} rainy days expected.`
    };
};

/**
 * Get watering tips based on crop and forecast
 */
const getWateringTips = (crop, forecast) => {
    const tips = [];
    const avgTemp = forecast.reduce((sum, day) => sum + day.avgTemperature, 0) / forecast.length;
    const totalRain = forecast.reduce((sum, day) => sum + day.totalRainfall, 0);

    // Temperature-based tips
    if (avgTemp > crop.optimalConditions.temperature.max) {
        tips.push('🌡️ Higher than optimal temperatures expected. Consider watering in early morning or evening to reduce evaporation.');
    }

    // Rainfall-based tips
    if (totalRain < 10) {
        tips.push('☀️ Low rainfall expected. Monitor soil moisture regularly and water as needed.');
    } else if (totalRain > 50) {
        tips.push('🌧️ Heavy rainfall expected. Reduce watering frequency and ensure proper drainage.');
    }

    // Crop-specific tips
    if (crop.waterRequirement === 'High') {
        tips.push('💧 This crop has high water requirements. Ensure consistent soil moisture.');
    } else if (crop.waterRequirement === 'Low') {
        tips.push('🌵 This crop is drought-tolerant. Avoid overwatering to prevent root rot.');
    }

    // General tips
    tips.push('📏 Water deeply but less frequently to encourage deep root growth.');
    tips.push('👁️ Check soil moisture before watering - stick your finger 2-3 inches into the soil.');

    return tips;
};

/**
 * Update watering schedule based on actual watering
 */
export const updateWateringRecord = async (recordId, date, watered) => {
    // This will be implemented in the routes to update the database
    return {
        success: true,
        message: 'Watering record updated'
    };
};
