import React from 'react';
import { useOutletContext } from 'react-router-dom';
import WateringSchedule from '../../components/dashboard/WateringSchedule';

const WateringPage = () => {
    const { sowingRecords, fetchSowingRecords } = useOutletContext();

    return (
        <WateringSchedule records={sowingRecords} onUpdate={fetchSowingRecords} />
    );
};

export default WateringPage;
