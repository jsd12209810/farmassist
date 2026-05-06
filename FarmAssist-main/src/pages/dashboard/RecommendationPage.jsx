import React from 'react';
import { useOutletContext } from 'react-router-dom';
import CropRecommendation from '../../components/dashboard/CropRecommendation';

const RecommendationPage = () => {
    const { fetchSowingRecords } = useOutletContext();

    return (
        <CropRecommendation onRecordCreated={fetchSowingRecords} />
    );
};

export default RecommendationPage;
