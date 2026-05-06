/**
 * Simulated Market Intelligence Service
 * Generates realistic price trends and forecasts for crops
 */

const getSeed = (cropName) => cropName.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);

const calculatePriceAtOffset = (cropName, dayOffset) => {
    const seed = getSeed(cropName);
    const basePrice = 20 + (seed % 80);
    const daySeed = (seed + dayOffset) * 123.45;
    const variance = Math.sin(daySeed) * (basePrice * 0.15);
    return Math.round((basePrice + variance) * 100) / 100;
};

export const getSimulatedMarketData = (cropName) => {
    const trends = [];
    const now = new Date();
    
    // Generate 7 days of history and 3 days of forecast
    for (let i = -7; i <= 3; i++) {
        const date = new Date(now.getTime() + i * 24 * 60 * 60 * 1000);
        const price = calculatePriceAtOffset(cropName, i);
        
        trends.push({
            date: date.toISOString().split('T')[0],
            price: price,
            isForecast: i > 0
        });
    }

    const currentPrice = trends[7].price;
    const prevPrice = trends[6].price;
    const priceChange = Math.round((currentPrice - prevPrice) * 100) / 100;
    const percentageChange = Math.round((priceChange / prevPrice) * 100 * 10) / 10;

    return {
        crop: cropName,
        currency: '₹',
        unit: 'kg',
        currentPrice,
        priceChange,
        percentageChange,
        trend: trends,
        analysis: {
            volatility: percentageChange > 5 ? 'High' : 'Stable',
            marketSentiment: percentageChange > 0 ? 'Bullish' : 'Bearish',
            recommendation: percentageChange > 2 ? 'Hold for Peak' : 'Ideal for Selling'
        }
    };
};

// New function for daily snapshots across all crops
export const getDailyMarketSnapshots = (crops, dayOffset = 0) => {
    return crops.map(crop => {
        const price = calculatePriceAtOffset(crop.name, dayOffset);
        const prevPrice = calculatePriceAtOffset(crop.name, dayOffset - 1);
        const change = Math.round((price - prevPrice) * 100) / 100;
        
        return {
            id: crop._id,
            name: crop.name,
            price,
            change,
            trend: change >= 0 ? 'up' : 'down'
        };
    });
};
