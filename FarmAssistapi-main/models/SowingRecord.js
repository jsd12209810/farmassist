import mongoose from 'mongoose';

const sowingRecordSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    crop: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Crop',
        required: true
    },
    cropName: {
        type: String,
        required: true
    },
    location: {
        latitude: {
            type: Number,
            required: true
        },
        longitude: {
            type: Number,
            required: true
        },
        name: {
            type: String
        }
    },
    sowingDate: {
        type: Date,
        required: true
    },
    expectedHarvestDate: {
        type: Date
    },
    status: {
        type: String,
        enum: ['planned', 'sowed', 'growing', 'harvested'],
        default: 'planned'
    },
    wateringSchedule: [{
        date: Date,
        recommended: Boolean,
        weatherCondition: String,
        rainfall: Number,
        temperature: Number,
        humidity: Number,
        reason: String,
        watered: {
            type: Boolean,
            default: false
        }
    }],
    successRate: {
        type: Number, // percentage
        default: 0
    },
    notes: {
        type: String
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    updatedAt: {
        type: Date,
        default: Date.now
    }
});

sowingRecordSchema.pre('save', function (next) {
    this.updatedAt = Date.now();
    next();
});

const SowingRecord = mongoose.model('SowingRecord', sowingRecordSchema);

export default SowingRecord;
