import express from 'express';
import Crop from '../models/Crop.js';
import { calculateSuccessRate } from '../services/cropRecommendation.js';
import { getSimulatedMarketData, getDailyMarketSnapshots } from '../services/marketService.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

/**
 * @route   GET /api/crops/market/daily
 * @desc    Get daily market snapshots for all crops
 * @access  Private
 */
router.get('/market/daily', protect, async (req, res) => {
    try {
        const crops = await Crop.find().select('name _id');
        const offset = parseInt(req.query.dayOffset) || 0;
        
        const snapshots = getDailyMarketSnapshots(crops, offset);
        
        res.json({
            success: true,
            data: snapshots
        });
    } catch (error) {
        console.error('Daily market error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error while fetching daily market snapshots'
        });
    }
});

/**
 * @route   GET /api/crops/:id/market
 * @desc    Get simulated market data for a crop
 * @access  Private
 */
router.get('/:id/market', protect, async (req, res) => {
    try {
        const crop = await Crop.findById(req.params.id);
        if (!crop) {
            return res.status(404).json({
                success: false,
                message: 'Crop not found'
            });
        }

        const marketData = getSimulatedMarketData(crop.name);
        res.json({
            success: true,
            data: marketData
        });
    } catch (error) {
        console.error('Market data error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error while fetching market data'
        });
    }
});

/**
 * @route   GET /api/crops
 * @desc    Get all crops
 * @access  Public
 */
router.get('/', async (req, res) => {
    try {
        const crops = await Crop.find().select('-__v');

        res.json({
            success: true,
            count: crops.length,
            data: crops
        });
    } catch (error) {
        console.error('Get crops error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error while fetching crops'
        });
    }
});

/**
 * @route   GET /api/crops/:id
 * @desc    Get single crop by ID
 * @access  Public
 */
router.get('/:id', async (req, res) => {
    try {
        const crop = await Crop.findById(req.params.id);

        if (!crop) {
            return res.status(404).json({
                success: false,
                message: 'Crop not found'
            });
        }

        res.json({
            success: true,
            data: crop
        });
    } catch (error) {
        console.error('Get crop error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error while fetching crop'
        });
    }
});

/**
 * @route   GET /api/crops/search/:name
 * @desc    Search crops by name
 * @access  Public
 */
router.get('/search/:name', async (req, res) => {
    try {
        const crops = await Crop.find({
            name: { $regex: req.params.name, $options: 'i' }
        });

        res.json({
            success: true,
            count: crops.length,
            data: crops
        });
    } catch (error) {
        console.error('Search crops error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error while searching crops'
        });
    }
});

/**
 * @route   POST /api/crops/recommend
 * @desc    Get crop recommendation with success rate
 * @access  Private
 */
router.post('/recommend', protect, async (req, res) => {
    try {
        const { cropId, latitude, longitude } = req.body;

        if (!cropId || !latitude || !longitude) {
            return res.status(400).json({
                success: false,
                message: 'Please provide crop ID and location coordinates'
            });
        }

        // Get crop details
        const crop = await Crop.findById(cropId);
        if (!crop) {
            return res.status(404).json({
                success: false,
                message: 'Crop not found'
            });
        }

        // Calculate success rate
        const recommendation = await calculateSuccessRate(crop, latitude, longitude);

        if (!recommendation.success) {
            return res.status(500).json(recommendation);
        }

        res.json({
            success: true,
            crop: {
                id: crop._id,
                name: crop.name,
                scientificName: crop.scientificName,
                waterRequirement: crop.waterRequirement,
                growthDuration: crop.growthDuration
            },
            ...recommendation.data
        });
    } catch (error) {
        console.error('Crop recommendation error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error while generating recommendation'
        });
    }
});

export default router;
