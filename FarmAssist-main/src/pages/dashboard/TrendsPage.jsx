import React from 'react';
import { useOutletContext } from 'react-router-dom';
import WeatherTrends from '../../components/dashboard/WeatherTrends';

const TrendsPage = () => {
    const { sowingRecords } = useOutletContext();

    return (
        <WeatherTrends records={sowingRecords} />
    );
};

export default TrendsPage;
