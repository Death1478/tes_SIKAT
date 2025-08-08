import React from 'react';
import CCTVGrid from './CCTVGrid';
import { cctvFeeds } from '../../data/mockData';

const CCTVPreview = () => {
  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <div className="flex items-center mb-4">
        <div className="w-3 h-3 bg-blue-500 rounded-sm mr-3"></div>
        <h2 className="text-xl font-semibold text-gray-800">
          Real-time CCTV Preview
        </h2>
      </div>
      <CCTVGrid feeds={cctvFeeds} />
    </div>
  );
};

export default CCTVPreview;
