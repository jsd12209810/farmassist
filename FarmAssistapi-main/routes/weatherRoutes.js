import express from 'express';
import { getCurrentWeather, getWeatherForecast, getWeatherByCity, getWeatherHistory } from '../services/weatherService.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

/**
 * @route   GET /api/weather/current
 * @desc    Get current weather by coordinates
 * @access  Private
 */
router.get('/current', protect, async (req, res) => {
    try {
        const { lat, lon } = req.query;

        if (!lat || !lon) {
            return res.status(400).json({
                success: false,
                message: 'Please provide latitude and longitude'
            });
        }

        const weather = await getCurrentWeather(parseFloat(lat), parseFloat(lon));

        if (!weather.success) {
            return res.status(500).json(weather);
        }

        res.json(weather);
    } catch (error) {
        console.error('Current weather error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error while fetching weather'
        });
    }
});

/**
 * @route   GET /api/weather/forecast
 * @desc    Get weather forecast by coordinates
 * @access  Private
 */
router.get('/forecast', protect, async (req, res) => {
    try {
        const { lat, lon, days } = req.query;

        if (!lat || !lon) {
            return res.status(400).json({
                success: false,
                message: 'Please provide latitude and longitude'
            });
        }

        const forecast = await getWeatherForecast(
            parseFloat(lat),
            parseFloat(lon),
            days ? parseInt(days) : 5
        );

        if (!forecast.success) {
            return res.status(500).json(forecast);
        }

        res.json(forecast);
    } catch (error) {
        console.error('Weather forecast error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error while fetching forecast'
        });
    }
});

/**
 * @route   GET /api/weather/city/:cityName
 * @desc    Get weather by city name
 * @access  Private
 */
router.get('/city/:cityName', protect, async (req, res) => {
    try {
        const weather = await getWeatherByCity(req.params.cityName);

        if (!weather.success) {
            return res.status(500).json(weather);
        }

        res.json(weather);
    } catch (error) {
        console.error('City weather error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error while fetching weather'
        });
    }
});

/**
 * @route   GET /api/weather/history
 * @desc    Get weather history for a location
 * @access  Private
 */
router.get('/history', protect, async (req, res) => {
    try {
        const { lat, lon } = req.query;

        if (!lat || !lon) {
            return res.status(400).json({
                success: false,
                message: 'Please provide latitude and longitude'
            });
        }

        const history = await getWeatherHistory(parseFloat(lat), parseFloat(lon));

        if (!history.success) {
            return res.status(500).json(history);
        }

        res.json(history);
    } catch (error) {
        console.error('Weather history error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error while fetching weather history'
        });
    }
});

export default router;
