import { getWeatherForecast } from './weatherService.js';

/**
 * Calculate crop success rate based on weather forecast and crop requirements
 */
export const calculateSuccessRate = async (crop, latitude, longitude) => {
    try {
        // Get weather forecast for the location
        const forecastResult = await getWeatherForecast(latitude, longitude, 7);

        if (!forecastResult.success) {
            return {
                success: false,
                message: 'Failed to get weather forecast'
            };
        }

        const forecast = forecastResult.data.forecast;
        let totalScore = 0;
        let factors = [];

        // Temperature compatibility (40% weight)
        const avgTemp = forecast.reduce((sum, day) => sum + day.avgTemperature, 0) / forecast.length;
        const tempScore = calculateTemperatureScore(avgTemp, crop.optimalConditions.temperature);
        totalScore += tempScore * 0.4;
        factors.push({
            factor: 'Temperature',
            score: Math.round(tempScore),
            current: `${Math.round(avgTemp)}°C`,
            optimal: `${crop.optimalConditions.temperature.min}-${crop.optimalConditions.temperature.max}°C`
        });

        // Rainfall compatibility (30% weight)
        const totalRainfall = forecast.reduce((sum, day) => sum + day.totalRainfall, 0);
        const monthlyRainfall = (totalRainfall / 7) * 30; // Estimate monthly rainfall
        const rainfallScore = calculateRainfallScore(monthlyRainfall, crop.optimalConditions.rainfall);
        totalScore += rainfallScore * 0.3;
        factors.push({
            factor: 'Rainfall',
            score: Math.round(rainfallScore),
            current: `${Math.round(monthlyRainfall)}mm/month`,
            optimal: `${crop.optimalConditions.rainfall.min}-${crop.optimalConditions.rainfall.max}mm/month`
        });

        // Humidity compatibility (20% weight)
        const avgHumidity = forecast.reduce((sum, day) => sum + day.avgHumidity, 0) / forecast.length;
        const humidityScore = crop.optimalConditions.humidity
            ? calculateHumidityScore(avgHumidity, crop.optimalConditions.humidity)
            : 80; // Default score if humidity not specified
        totalScore += humidityScore * 0.2;
        factors.push({
            factor: 'Humidity',
            score: Math.round(humidityScore),
            current: `${Math.round(avgHumidity)}%`,
            optimal: crop.optimalConditions.humidity
                ? `${crop.optimalConditions.humidity.min}-${crop.optimalConditions.humidity.max}%`
                : 'Not specified'
        });

        // Season compatibility (10% weight)
        const currentSeason = getCurrentSeason();
        const seasonScore = crop.growingSeason.includes(currentSeason) ? 100 : 50;
        totalScore += seasonScore * 0.1;
        factors.push({
            factor: 'Season',
            score: seasonScore,
            current: currentSeason,
            optimal: crop.growingSeason.join(', ')
        });

        return {
            success: true,
            data: {
                successRate: Math.round(totalScore),
                factors: factors,
                recommendation: getRecommendation(totalScore),
                weatherSummary: {
                    avgTemperature: Math.round(avgTemp * 10) / 10,
                    totalRainfall: Math.round(totalRainfall * 10) / 10,
                    avgHumidity: Math.round(avgHumidity)
                }
            }
        };
    } catch (error) {
        console.error('Success rate calculation error:', error);
        return {
            success: false,
            message: 'Failed to calculate success rate',
            error: error.message
        };
    }
};

/**
 * Calculate temperature compatibility score
 */
const calculateTemperatureScore = (currentTemp, optimalTemp) => {
    const { min, max } = optimalTemp;
    const optimal = (min + max) / 2;

    if (currentTemp >= min && currentTemp <= max) {
        return 100;
    } else if (currentTemp < min) {
        const diff = min - currentTemp;
        return Math.max(0, 100 - (diff * 5)); // 5 points per degree below
    } else {
        const diff = currentTemp - max;
        return Math.max(0, 100 - (diff * 5)); // 5 points per degree above
    }
};

/**
 * Calculate rainfall compatibility score
 */
const calculateRainfallScore = (currentRainfall, optimalRainfall) => {
    const { min, max } = optimalRainfall;

    if (currentRainfall >= min && currentRainfall <= max) {
        return 100;
    } else if (currentRainfall < min) {
        const diff = min - currentRainfall;
        const percentage = (currentRainfall / min) * 100;
        return Math.max(0, percentage);
    } else {
        const diff = currentRainfall - max;
        const percentage = (max / currentRainfall) * 100;
        return Math.max(0, percentage);
    }
};

/**
 * Calculate humidity compatibility score
 */
const calculateHumidityScore = (currentHumidity, optimalHumidity) => {
    const { min, max } = optimalHumidity;

    if (currentHumidity >= min && currentHumidity <= max) {
        return 100;
    } else if (currentHumidity < min) {
        const diff = min - currentHumidity;
        return Math.max(0, 100 - (diff * 2));
    } else {
        const diff = currentHumidity - max;
        return Math.max(0, 100 - (diff * 2));
    }
};

/**
 * Get current season based on month
 */
const getCurrentSeason = () => {
    const month = new Date().getMonth() + 1;

    if (month >= 3 && month <= 5) return 'Spring';
    if (month >= 6 && month <= 8) return 'Summer';
    if (month >= 9 && month <= 11) return 'Autumn';
    return 'Winter';
};

/**
 * Get recommendation based on success rate
 */
const getRecommendation = (successRate) => {
    if (successRate >= 80) {
        return 'Excellent conditions for this crop! Highly recommended to proceed with sowing.';
    } else if (successRate >= 60) {
        return 'Good conditions for this crop. You can proceed with sowing with proper care.';
    } else if (successRate >= 40) {
        return 'Moderate conditions. Consider additional measures like irrigation or protection.';
    } else {
        return 'Conditions are not ideal for this crop. Consider alternative crops or wait for better weather.';
    }
};
