import mongoose from 'mongoose';
import dotenv from 'dotenv';
import WeatherHistory from './models/WeatherHistory.js';

dotenv.config();

const LATITUDE = 11.1087;
const LONGITUDE = 77.0055;
const LOCATION_NAME = 'Coimbatore Farm';

const generateMockData = () => {
    const data = [];
    const now = new Date();
    
    // Generate 48 hours of data (one every hour)
    for (let i = 0; i < 48; i++) {
        const timestamp = new Date(now.getTime() - (48 - i) * 60 * 60 * 1000);
        
        // Dynamic temperature (higher in middle of day)
        const hour = timestamp.getHours();
        const baseTemp = 28;
        const tempVariance = Math.sin((hour - 6) * Math.PI / 12) * 5;
        const temperature = Math.round((baseTemp + tempVariance + (Math.random() * 2 - 1)) * 10) / 10;
        
        // Inverse humidity (higher at night)
        const baseHumidity = 60;
        const humVariance = Math.sin((hour - 18) * Math.PI / 12) * 15;
        const humidity = Math.round(baseHumidity + humVariance + (Math.random() * 5 - 2.5));
        
        // Conditions based on humidity
        let weatherCondition = 'Clear';
        if (humidity > 75) weatherCondition = 'Rain';
        else if (humidity > 65) weatherCondition = 'Clouds';
        
        data.push({
            location: {
                name: LOCATION_NAME,
                latitude: LATITUDE,
                longitude: LONGITUDE
            },
            temperature,
            humidity,
            weatherCondition,
            timestamp
        });
    }
    return data;
};

const seedWeather = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('✅ Connected to MongoDB');

        // Clear existing history for this location to avoid duplicates
        await WeatherHistory.deleteMany({
            'location.latitude': LATITUDE,
            'location.longitude': LONGITUDE
        });
        console.log('🗑️  Cleared existing weather history for location');

        const mockData = generateMockData();
        await WeatherHistory.insertMany(mockData);
        console.log(`✅ Successfully seeded ${mockData.length} weather history records`);

        mongoose.connection.close();
        process.exit(0);
    } catch (error) {
        console.error('❌ Error seeding weather data:', error);
        process.exit(1);
    }
};

seedWeather();
