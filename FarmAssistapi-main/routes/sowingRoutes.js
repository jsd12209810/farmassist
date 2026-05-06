import express from 'express';
import SowingRecord from '../models/SowingRecord.js';
import Crop from '../models/Crop.js';
import { generateWateringSchedule } from '../services/wateringSchedule.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

/**
 * @route   POST /api/sowing
 * @desc    Create a new sowing record
 * @access  Private
 */
router.post('/', protect, async (req, res) => {
    try {
        const { cropId, latitude, longitude, locationName, sowingDate, status, notes } = req.body;

        if (!cropId || !latitude || !longitude || !sowingDate) {
            return res.status(400).json({
                success: false,
                message: 'Please provide crop, location, and sowing date'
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

        // Calculate expected harvest date
        const expectedHarvestDate = new Date(sowingDate);
        expectedHarvestDate.setDate(expectedHarvestDate.getDate() + crop.growthDuration);

        // Generate watering schedule
        const scheduleResult = await generateWateringSchedule(
            crop,
            latitude,
            longitude,
            new Date(sowingDate)
        );

        // Create sowing record
        const sowingRecord = await SowingRecord.create({
            user: req.user._id,
            crop: cropId,
            cropName: crop.name,
            location: {
                latitude,
                longitude,
                name: locationName
            },
            sowingDate: new Date(sowingDate),
            expectedHarvestDate,
            status: status || 'planned',
            wateringSchedule: scheduleResult.success ? scheduleResult.data.schedule : [],
            notes
        });

        res.status(201).json({
            success: true,
            message: 'Sowing record created successfully',
            data: sowingRecord,
            wateringInfo: scheduleResult.success ? {
                summary: scheduleResult.data.summary,
                tips: scheduleResult.data.tips
            } : null
        });
    } catch (error) {
        console.error('Create sowing record error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error while creating sowing record'
        });
    }
});

/**
 * @route   GET /api/sowing
 * @desc    Get all sowing records for logged-in user
 * @access  Private
 */
router.get('/', protect, async (req, res) => {
    try {
        const records = await SowingRecord.find({ user: req.user._id })
            .populate('crop')
            .sort({ createdAt: -1 });

        res.json({
            success: true,
            count: records.length,
            data: records
        });
    } catch (error) {
        console.error('Get sowing records error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error while fetching records'
        });
    }
});

/**
 * @route   GET /api/sowing/:id
 * @desc    Get single sowing record
 * @access  Private
 */
router.get('/:id', protect, async (req, res) => {
    try {
        const record = await SowingRecord.findById(req.params.id).populate('crop');

        if (!record) {
            return res.status(404).json({
                success: false,
                message: 'Sowing record not found'
            });
        }

        // Check if record belongs to user
        if (record.user.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                success: false,
                message: 'Not authorized to access this record'
            });
        }

        res.json({
            success: true,
            data: record
        });
    } catch (error) {
        console.error('Get sowing record error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error while fetching record'
        });
    }
});

/**
 * @route   PUT /api/sowing/:id/watering
 * @desc    Update watering record
 * @access  Private
 */
router.put('/:id/watering', protect, async (req, res) => {
    try {
        const { date, watered } = req.body;

        const record = await SowingRecord.findById(req.params.id);

        if (!record) {
            return res.status(404).json({
                success: false,
                message: 'Sowing record not found'
            });
        }

        // Check if record belongs to user
        if (record.user.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                success: false,
                message: 'Not authorized to update this record'
            });
        }

        // Find and update the watering schedule entry
        const scheduleEntry = record.wateringSchedule.find(
            entry => new Date(entry.date).toDateString() === new Date(date).toDateString()
        );

        if (scheduleEntry) {
            scheduleEntry.watered = watered;
            await record.save();

            res.json({
                success: true,
                message: 'Watering record updated',
                data: record
            });
        } else {
            res.status(404).json({
                success: false,
                message: 'Watering schedule entry not found for this date'
            });
        }
    } catch (error) {
        console.error('Update watering record error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error while updating watering record'
        });
    }
});

/**
 * @route   PUT /api/sowing/:id/status
 * @desc    Update sowing record status
 * @access  Private
 */
router.put('/:id/status', protect, async (req, res) => {
    try {
        const { status } = req.body;

        if (!['planned', 'sowed', 'growing', 'harvested'].includes(status)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid status value'
            });
        }

        const record = await SowingRecord.findById(req.params.id);

        if (!record) {
            return res.status(404).json({
                success: false,
                message: 'Sowing record not found'
            });
        }

        // Check if record belongs to user
        if (record.user.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                success: false,
                message: 'Not authorized to update this record'
            });
        }

        record.status = status;
        await record.save();

        res.json({
            success: true,
            message: 'Status updated successfully',
            data: record
        });
    } catch (error) {
        console.error('Update status error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error while updating status'
        });
    }
});

/**
 * @route   DELETE /api/sowing/:id
 * @desc    Delete sowing record
 * @access  Private
 */
router.delete('/:id', protect, async (req, res) => {
    try {
        const record = await SowingRecord.findById(req.params.id);

        if (!record) {
            return res.status(404).json({
                success: false,
                message: 'Sowing record not found'
            });
        }

        // Check if record belongs to user
        if (record.user.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                success: false,
                message: 'Not authorized to delete this record'
            });
        }

        await record.deleteOne();

        res.json({
            success: true,
            message: 'Sowing record deleted successfully'
        });
    } catch (error) {
        console.error('Delete sowing record error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error while deleting record'
        });
    }
});

/**
 * @route   POST /api/sowing/:id/refresh-schedule
 * @desc    Refresh watering schedule with latest weather data
 * @access  Private
 */
router.post('/:id/refresh-schedule', protect, async (req, res) => {
    try {
        const record = await SowingRecord.findById(req.params.id).populate('crop');

        if (!record) {
            return res.status(404).json({
                success: false,
                message: 'Sowing record not found'
            });
        }

        // Check if record belongs to user
        if (record.user.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                success: false,
                message: 'Not authorized to update this record'
            });
        }

        // Generate new watering schedule
        const scheduleResult = await generateWateringSchedule(
            record.crop,
            record.location.latitude,
            record.location.longitude,
            record.sowingDate
        );

        if (!scheduleResult.success) {
            return res.status(500).json(scheduleResult);
        }

        record.wateringSchedule = scheduleResult.data.schedule;
        await record.save();

        res.json({
            success: true,
            message: 'Watering schedule refreshed successfully',
            data: record,
            wateringInfo: {
                summary: scheduleResult.data.summary,
                tips: scheduleResult.data.tips
            }
        });
    } catch (error) {
        console.error('Refresh schedule error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error while refreshing schedule'
        });
    }
});

export default router;
