import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Crop from './models/Crop.js';

dotenv.config();

const crops = [
    {
        name: 'Rice',
        scientificName: 'Oryza sativa',
        optimalConditions: {
            temperature: { min: 20, max: 35 },
            rainfall: { min: 100, max: 200 },
            soilMoisture: { min: 60, max: 80 },
            humidity: { min: 60, max: 80 }
        },
        growingSeason: ['Summer', 'Monsoon'],
        waterRequirement: 'High',
        wateringFrequency: 2,
        growthDuration: 120,
        description: 'Rice is a staple food crop that requires flooded conditions and warm temperatures.'
    },
    {
        name: 'Wheat',
        scientificName: 'Triticum aestivum',
        optimalConditions: {
            temperature: { min: 10, max: 25 },
            rainfall: { min: 30, max: 80 },
            soilMoisture: { min: 40, max: 60 },
            humidity: { min: 40, max: 70 }
        },
        growingSeason: ['Winter', 'Spring'],
        waterRequirement: 'Medium',
        wateringFrequency: 7,
        growthDuration: 120,
        description: 'Wheat is a cool-season crop that thrives in moderate temperatures and well-drained soil.'
    },
    {
        name: 'Corn (Maize)',
        scientificName: 'Zea mays',
        optimalConditions: {
            temperature: { min: 18, max: 32 },
            rainfall: { min: 50, max: 100 },
            soilMoisture: { min: 50, max: 70 },
            humidity: { min: 50, max: 75 }
        },
        growingSeason: ['Spring', 'Summer'],
        waterRequirement: 'Medium',
        wateringFrequency: 5,
        growthDuration: 90,
        description: 'Corn is a warm-season crop that requires consistent moisture and warm temperatures.'
    },
    {
        name: 'Tomato',
        scientificName: 'Solanum lycopersicum',
        optimalConditions: {
            temperature: { min: 18, max: 27 },
            rainfall: { min: 40, max: 80 },
            soilMoisture: { min: 50, max: 70 },
            humidity: { min: 50, max: 70 }
        },
        growingSeason: ['Spring', 'Summer', 'Autumn'],
        waterRequirement: 'Medium',
        wateringFrequency: 3,
        growthDuration: 75,
        description: 'Tomatoes are versatile crops that need warm temperatures and consistent watering.'
    },
    {
        name: 'Potato',
        scientificName: 'Solanum tuberosum',
        optimalConditions: {
            temperature: { min: 15, max: 20 },
            rainfall: { min: 50, max: 75 },
            soilMoisture: { min: 50, max: 70 },
            humidity: { min: 60, max: 80 }
        },
        growingSeason: ['Spring', 'Autumn'],
        waterRequirement: 'Medium',
        wateringFrequency: 5,
        growthDuration: 90,
        description: 'Potatoes prefer cool temperatures and consistent moisture throughout growth.'
    },
    {
        name: 'Cotton',
        scientificName: 'Gossypium',
        optimalConditions: {
            temperature: { min: 21, max: 30 },
            rainfall: { min: 50, max: 100 },
            soilMoisture: { min: 40, max: 60 },
            humidity: { min: 50, max: 70 }
        },
        growingSeason: ['Summer'],
        waterRequirement: 'Medium',
        wateringFrequency: 7,
        growthDuration: 150,
        description: 'Cotton is a warm-season fiber crop requiring long growing season and moderate water.'
    },
    {
        name: 'Soybean',
        scientificName: 'Glycine max',
        optimalConditions: {
            temperature: { min: 20, max: 30 },
            rainfall: { min: 50, max: 100 },
            soilMoisture: { min: 50, max: 70 },
            humidity: { min: 60, max: 80 }
        },
        growingSeason: ['Summer'],
        waterRequirement: 'Medium',
        wateringFrequency: 5,
        growthDuration: 100,
        description: 'Soybeans are legumes that fix nitrogen and require warm temperatures.'
    },
    {
        name: 'Sugarcane',
        scientificName: 'Saccharum officinarum',
        optimalConditions: {
            temperature: { min: 20, max: 35 },
            rainfall: { min: 150, max: 250 },
            soilMoisture: { min: 60, max: 80 },
            humidity: { min: 70, max: 90 }
        },
        growingSeason: ['Spring', 'Summer'],
        waterRequirement: 'High',
        wateringFrequency: 3,
        growthDuration: 365,
        description: 'Sugarcane is a tropical crop requiring high rainfall and warm temperatures.'
    },
    {
        name: 'Onion',
        scientificName: 'Allium cepa',
        optimalConditions: {
            temperature: { min: 13, max: 24 },
            rainfall: { min: 30, max: 60 },
            soilMoisture: { min: 40, max: 60 },
            humidity: { min: 50, max: 70 }
        },
        growingSeason: ['Winter', 'Spring'],
        waterRequirement: 'Low',
        wateringFrequency: 7,
        growthDuration: 100,
        description: 'Onions are cool-season crops that prefer moderate temperatures and well-drained soil.'
    },
    {
        name: 'Carrot',
        scientificName: 'Daucus carota',
        optimalConditions: {
            temperature: { min: 15, max: 20 },
            rainfall: { min: 30, max: 50 },
            soilMoisture: { min: 40, max: 60 },
            humidity: { min: 50, max: 70 }
        },
        growingSeason: ['Spring', 'Autumn'],
        waterRequirement: 'Low',
        wateringFrequency: 5,
        growthDuration: 70,
        description: 'Carrots thrive in cool weather with loose, well-drained soil.'
    }
];

const seedDatabase = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('✅ Connected to MongoDB');

        // Clear existing crops
        await Crop.deleteMany({});
        console.log('🗑️  Cleared existing crops');

        // Insert new crops
        await Crop.insertMany(crops);
        console.log(`✅ Successfully seeded ${crops.length} crops`);

        mongoose.connection.close();
        console.log('👋 Database connection closed');
        process.exit(0);
    } catch (error) {
        console.error('❌ Error seeding database:', error);
        process.exit(1);
    }
};

seedDatabase();
