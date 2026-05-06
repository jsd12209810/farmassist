import mongoose from 'mongoose';

const weatherHistorySchema = new mongoose.Schema({
    location: {
        name: String,
        latitude: {
            type: Number,
            required: true
        },
        longitude: {
            type: Number,
            required: true
        }
    },
    temperature: {
        type: Number,
        required: true
    },
    humidity: {
        type: Number,
        required: true
    },
    weatherCondition: {
        type: String,
        required: true
    },
    timestamp: {
        type: Date,
        default: Date.now,
        index: true
    }
}, {
    timestamps: true
});

// Index for efficient querying by location and time
weatherHistorySchema.index({ 'location.latitude': 1, 'location.longitude': 1, timestamp: -1 });

const WeatherHistory = mongoose.model('WeatherHistory', weatherHistorySchema);

export default WeatherHistory;
