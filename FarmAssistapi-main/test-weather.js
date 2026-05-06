import dotenv from 'dotenv';
import { getWeatherForecast } from './services/weatherService.js';

dotenv.config();

async function test() {
    const lat = 11.1087;
    const lon = 77.0055;
    console.log(`Testing weather forecast for lat: ${lat}, lon: ${lon}`);
    
    const result = await getWeatherForecast(lat, lon, 7);
    if (result.success) {
        console.log('Success! Daily Forecast sample:');
        console.log(JSON.stringify(result.data.forecast[0], null, 2));
    } else {
        console.log('Failed:', result.message);
    }
}

test();
