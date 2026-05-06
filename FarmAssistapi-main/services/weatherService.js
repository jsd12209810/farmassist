import axios from 'axios';
import WeatherHistory from '../models/WeatherHistory.js';

const WEATHER_API_KEY = process.env.WEATHER_API_KEY;
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

// Debug: Check if API key is loaded
console.log('🔑 Weather API Key loaded:', WEATHER_API_KEY ? `${WEATHER_API_KEY.substring(0, 8)}...` : 'NOT FOUND');
console.log('🔑 API Key length:', WEATHER_API_KEY?.length || 0);

/**
 * Get current weather data for given coordinates
 */
export const getCurrentWeather = async (latitude, longitude) => {
    try {
        const response = await axios.get(`${BASE_URL}/weather`, {
            params: {
                lat: latitude,
                lon: longitude,
                appid: WEATHER_API_KEY,
                units: 'metric'
            }
        });

        // Save weather snapshot asynchronously
        saveWeatherSnapshot(latitude, longitude, response.data);

        return {
            success: true,
            data: {
                temperature: response.data.main.temp,
                feelsLike: response.data.main.feels_like,
                humidity: response.data.main.humidity,
                pressure: response.data.main.pressure,
                weather: response.data.weather[0].main,
                description: response.data.weather[0].description,
                windSpeed: response.data.wind.speed,
                clouds: response.data.clouds.all,
                rain: response.data.rain ? response.data.rain['1h'] || 0 : 0,
                location: response.data.name
            }
        };
    } catch (error) {
        console.error('Weather API Error:', error.response?.data || error.message);
        return {
            success: false,
            message: 'Failed to fetch weather data',
            error: error.response?.data?.message || error.message
        };
    }
};

/**
 * Get 5-day weather forecast for given coordinates
 */
export const getWeatherForecast = async (latitude, longitude, days = 5) => {
    try {
        const response = await axios.get(`${BASE_URL}/forecast`, {
            params: {
                lat: latitude,
                lon: longitude,
                appid: WEATHER_API_KEY,
                units: 'metric'
            }
        });

        // Process forecast data - API returns 3-hour intervals
        const forecastData = response.data.list.slice(0, days * 8).map(item => ({
            date: new Date(item.dt * 1000),
            temperature: item.main.temp,
            humidity: item.main.humidity || 0,
            weather: item.weather[0].main,
            description: item.weather[0].description,
            rain: item.rain ? item.rain['3h'] || 0 : 0,
            windSpeed: item.wind.speed,
            clouds: item.clouds.all
        }));

        // Group by day and calculate daily averages
        const dailyForecast = [];
        for (let i = 0; i < days; i++) {
            const dayData = forecastData.slice(i * 8, (i + 1) * 8);
            if (dayData.length === 0) break;

            const avgTemp = dayData.reduce((sum, d) => sum + d.temperature, 0) / dayData.length;
            const avgHumidity = dayData.reduce((sum, d) => sum + d.humidity, 0) / dayData.length;
            const totalRain = dayData.reduce((sum, d) => sum + d.rain, 0);
            const maxTemp = Math.max(...dayData.map(d => d.temperature));
            const minTemp = Math.min(...dayData.map(d => d.temperature));

            dailyForecast.push({
                date: dayData[0].date,
                avgTemperature: Math.round(avgTemp * 10) / 10,
                maxTemperature: Math.round(maxTemp * 10) / 10,
                minTemperature: Math.round(minTemp * 10) / 10,
                avgHumidity: Math.round(avgHumidity),
                totalRainfall: Math.round(totalRain * 10) / 10,
                weather: dayData[4]?.weather || dayData[0].weather,
                description: dayData[4]?.description || dayData[0].description
            });
        }

        return {
            success: true,
            data: {
                location: response.data.city.name,
                forecast: dailyForecast
            }
        };
    } catch (error) {
        console.error('Forecast API Error:', error.response?.data || error.message);
        return {
            success: false,
            message: 'Failed to fetch weather forecast',
            error: error.response?.data?.message || error.message
        };
    }
};

/**
 * Get weather data by city name
 */
export const getWeatherByCity = async (cityName) => {
    try {
        const response = await axios.get(`${BASE_URL}/weather`, {
            params: {
                q: cityName,
                appid: WEATHER_API_KEY,
                units: 'metric'
            }
        });

        return {
            success: true,
            data: {
                temperature: response.data.main.temp,
                humidity: response.data.main.humidity,
                weather: response.data.weather[0].main,
                description: response.data.weather[0].description,
                coordinates: {
                    latitude: response.data.coord.lat,
                    longitude: response.data.coord.lon
                }
            }
        };
    } catch (error) {
        return {
            success: false,
            message: 'Failed to fetch weather data for city',
            error: error.response?.data?.message || error.message
        };
    }
};
/**
 * Save a snapshot of current weather to history
 */
const saveWeatherSnapshot = async (latitude, longitude, weatherData) => {
    try {
        // Check if we already have a record from the last hour for this location
        const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000);
        const existingRecord = await WeatherHistory.findOne({
            'location.latitude': { $gt: latitude - 0.01, $lt: latitude + 0.01 },
            'location.longitude': { $gt: longitude - 0.01, $lt: longitude + 0.01 },
            timestamp: { $gte: oneHourAgo }
        });

        if (existingRecord) return;

        await WeatherHistory.create({
            location: {
                name: weatherData.name,
                latitude,
                longitude
            },
            temperature: weatherData.main.temp,
            humidity: weatherData.main.humidity,
            weatherCondition: weatherData.weather[0].main
        });
    } catch (error) {
        console.error('Failed to save weather snapshot:', error);
    }
};

/**
 * Get weather history for a location
 */
export const getWeatherHistory = async (latitude, longitude) => {
    try {
        const history = await WeatherHistory.find({
            'location.latitude': { $gt: latitude - 0.1, $lt: latitude + 0.1 },
            'location.longitude': { $gt: longitude - 0.1, $lt: longitude + 0.1 }
        })
        .sort({ timestamp: -1 })
        .limit(24); // Last 24 records

        return {
            success: true,
            data: history
        };
    } catch (error) {
        console.error('Weather history error:', error);
        return {
            success: false,
            message: 'Failed to fetch weather history'
        };
    }
};
