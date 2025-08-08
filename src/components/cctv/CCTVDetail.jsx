import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { cctvFeeds } from '../../data/mockData';
import cctvVideo from '../../assets/VIDEO 1.mp4';

const CCTVDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const feed = cctvFeeds.find(f => f.id === parseInt(id));

  if (!feed) {
    return <div className="p-6 text-red-500">CCTV tidak ditemukan</div>;
  }

  return (
    <div className="flex flex-col h-screen bg-black">
      {/* Header */}
      <div className="p-4 bg-gray-900 flex items-center">
        <button
          onClick={() => navigate(-1)}
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded mr-4"
        >
          ← Kembali
        </button>
        <h2 className="text-white text-xl font-semibold">{feed.location}</h2>
      </div>

      {/* Video Full Height */}
      <div className="flex-1">
        <video
          src={cctvVideo} // nanti bisa ganti link stream CCTV
          autoPlay
          controls
          className="w-full h-full object-cover"
        />
      </div>
    </div>
  );
};

export default CCTVDetail;
