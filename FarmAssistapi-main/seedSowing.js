import mongoose from 'mongoose';
import dotenv from 'dotenv';
import SowingRecord from './models/SowingRecord.js';
import Crop from './models/Crop.js';
import User from './models/User.js';

dotenv.config();

const LATITUDE = 11.1087;
const LONGITUDE = 77.0055;
const LOCATION_NAME = 'Coimbatore Farm';

const seedSowing = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('✅ Connected to MongoDB');

        // Get the first user (Farmer)
        const user = await User.findOne();
        if (!user) {
            console.log('❌ No user found to associate records with');
            process.exit(1);
        }

        // Get all crops
        const crops = await Crop.find();
        if (crops.length === 0) {
            console.log('❌ No crops found. Run seedCrops.js first');
            process.exit(1);
        }

        // Clear existing sowing records for this user to avoid clutter
        await SowingRecord.deleteMany({ userId: user._id });
        console.log('🗑️  Cleared existing sowing records');

        const records = [
            {
                userId: user._id,
                cropId: crops.find(c => c.name === 'Rice')._id,
                cropName: 'Rice',
                location: { name: LOCATION_NAME, latitude: LATITUDE, longitude: LONGITUDE },
                sowingDate: new Date('2026-03-01'),
                expectedHarvestDate: new Date('2026-06-30'),
                status: 'growing'
            },
            {
                userId: user._id,
                cropId: crops.find(c => c.name === 'Sugarcane')._id,
                cropName: 'Sugarcane',
                location: { name: LOCATION_NAME, latitude: LATITUDE, longitude: LONGITUDE },
                sowingDate: new Date('2026-04-18'),
                expectedHarvestDate: new Date('2027-04-18'),
                status: 'growing'
            },
            {
                userId: user._id,
                cropId: crops.find(c => c.name === 'Corn (Maize)')._id,
                cropName: 'Corn (Maize)',
                location: { name: LOCATION_NAME, latitude: LATITUDE, longitude: LONGITUDE },
                sowingDate: new Date('2026-03-15'),
                expectedHarvestDate: new Date('2026-06-15'),
                status: 'growing'
            },
            {
                userId: user._id,
                cropId: crops.find(c => c.name === 'Tomato')._id,
                cropName: 'Tomato',
                location: { name: LOCATION_NAME, latitude: LATITUDE, longitude: LONGITUDE },
                sowingDate: new Date('2026-04-05'),
                expectedHarvestDate: new Date('2026-06-20'),
                status: 'growing'
            },
            {
                userId: user._id,
                cropId: crops.find(c => c.name === 'Cotton')._id,
                cropName: 'Cotton',
                location: { name: LOCATION_NAME, latitude: LATITUDE, longitude: LONGITUDE },
                sowingDate: new Date('2026-02-10'),
                expectedHarvestDate: new Date('2026-07-10'),
                status: 'growing'
            }
        ];

        // Enrich with mock watering schedule for Sustainability Score
        for (const record of records) {
            const schedule = [];
            const now = new Date();
            for (let i = -10; i <= 5; i++) {
                const date = new Date(now.getTime() + i * 24 * 60 * 60 * 1000);
                const isPast = i < 0;
                schedule.push({
                    date,
                    recommended: true,
                    watered: isPast ? (Math.random() > 0.2) : false, // 80% compliance in past
                    reason: 'Daily cycle based on soil moisture'
                });
            }
            record.wateringSchedule = schedule;
        }

        await SowingRecord.insertMany(records);
        console.log(`✅ Successfully seeded ${records.length} active sowing records`);

        mongoose.connection.close();
        process.exit(0);
    } catch (error) {
        console.error('❌ Error seeding sowing data:', error);
        process.exit(1);
    }
};

seedSowing();
