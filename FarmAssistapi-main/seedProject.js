import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User.js';
import Crop from './models/Crop.js';
import SowingRecord from './models/SowingRecord.js';
import WeatherHistory from './models/WeatherHistory.js';
import bcrypt from 'bcryptjs';

dotenv.config();

const LATITUDE = 11.1087;
const LONGITUDE = 77.0055;
const LOCATION_NAME = 'Coimbatore Farm';

const seedProject = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('✅ Connected to MongoDB');

        // 1. Ensure a Demo User exists
        let user = await User.findOne({ email: 'fazil@farmassist.com' });
        if (!user) {
            const hashedPassword = await bcrypt.hash('fazil123', 10);
            user = await User.create({
                name: 'mohmed fazil',
                email: 'fazil@farmassist.com',
                password: hashedPassword,
                farmLocation: { latitude: LATITUDE, longitude: LONGITUDE, name: LOCATION_NAME }
            });
            console.log('👤 Created Demo User: mohmed fazil');
        } else {
            console.log('👤 Using existing user: mohmed fazil');
        }

        // 2. Clear previous demo records for this user
        await SowingRecord.deleteMany({ user: user._id });
        await WeatherHistory.deleteMany({ 'location.latitude': LATITUDE });
        console.log('🗑️  Cleared existing demo data');

        // 3. Get all crops
        const crops = await Crop.find();
        if (crops.length === 0) {
            throw new Error('No crops found. Please run seedCrops.js first.');
        }

        // 4. Create Active Sowing Records (6 Records)
        const sowingData = [
            { name: 'Rice', start: -48, duration: 120 },
            { name: 'Sugarcane', start: -10, duration: 365 },
            { name: 'Corn (Maize)', start: -30, duration: 90 },
            { name: 'Tomato', start: -15, duration: 75 },
            { name: 'Cotton', start: -60, duration: 150 },
            { name: 'Potato', start: -20, duration: 90 }
        ];

        const finalRecords = [];
        const now = new Date();

        for (const item of sowingData) {
            const crop = crops.find(c => c.name === item.name);
            if (!crop) continue;

            const sowingDate = new Date(now.getTime() + item.start * 24 * 60 * 60 * 1000);
            const expectedHarvestDate = new Date(sowingDate.getTime() + item.duration * 24 * 60 * 60 * 1000);
            
            // Generate Watering History (10 days)
            const schedule = [];
            for (let i = -10; i <= 3; i++) {
                const date = new Date(now.getTime() + i * 24 * 60 * 60 * 1000);
                schedule.push({
                    date,
                    recommended: true,
                    watered: i < 0 ? (Math.random() > 0.15) : false, // 85% compliance
                    reason: 'Optimal soil moisture threshold',
                    temperature: 30,
                    humidity: 60
                });
            }

            finalRecords.push({
                user: user._id, // Corrected field name
                crop: crop._id, // Corrected field name
                cropName: crop.name,
                location: { name: LOCATION_NAME, latitude: LATITUDE, longitude: LONGITUDE },
                sowingDate,
                expectedHarvestDate,
                status: 'growing',
                wateringSchedule: schedule
            });
        }

        await SowingRecord.insertMany(finalRecords);
        console.log(`✅ Seeded ${finalRecords.length} Active Sowing Records`);

        // 5. Create 48-Hour Weather History
        const weatherHistoryData = [];
        for (let i = 0; i < 48; i++) {
            const timestamp = new Date(now.getTime() - (48 - i) * 60 * 60 * 1000);
            const hour = timestamp.getHours();
            const temperature = 28 + Math.sin((hour - 6) * Math.PI / 12) * 5 + (Math.random() * 2 - 1);
            const humidity = 60 + Math.sin((hour - 18) * Math.PI / 12) * 15 + (Math.random() * 5 - 2.5);
            
            weatherHistoryData.push({
                location: { name: LOCATION_NAME, latitude: LATITUDE, longitude: LONGITUDE },
                temperature: Math.round(temperature * 10) / 10,
                humidity: Math.round(humidity),
                weatherCondition: humidity > 70 ? 'Rain' : humidity > 50 ? 'Clouds' : 'Clear',
                timestamp
            });
        }

        await WeatherHistory.insertMany(weatherHistoryData);
        console.log('📈 Seeded 48 hours of Weather History');

        console.log('\n🌟 PRE-LOAD COMPLETE for University Presentation!');
        console.log('Email: fazil@farmassist.com | Password: fazil123');
        
        mongoose.connection.close();
        process.exit(0);
    } catch (error) {
        console.error('❌ Error seeding project:', error);
        process.exit(1);
    }
};

seedProject();
