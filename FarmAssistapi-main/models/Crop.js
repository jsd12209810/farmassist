import mongoose from 'mongoose';

const cropSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    scientificName: {
        type: String,
        trim: true
    },
    optimalConditions: {
        temperature: {
            min: { type: Number, required: true }, // in Celsius
            max: { type: Number, required: true }
        },
        rainfall: {
            min: { type: Number, required: true }, // in mm per month
            max: { type: Number, required: true }
        },
        soilMoisture: {
            min: { type: Number, required: true }, // percentage
            max: { type: Number, required: true }
        },
        humidity: {
            min: { type: Number },
            max: { type: Number }
        }
    },
    growingSeason: {
        type: [String], // e.g., ['Spring', 'Summer']
        required: true
    },
    waterRequirement: {
        type: String,
        enum: ['Low', 'Medium', 'High'],
        required: true
    },
    wateringFrequency: {
        type: Number, // days between watering
        required: true
    },
    growthDuration: {
        type: Number, // in days
        required: true
    },
    description: {
        type: String
    }
});

const Crop = mongoose.model('Crop', cropSchema);

export default Crop;
