import React from 'react';
import { Link } from 'react-router-dom';

const CCTVFeed = ({ feed }) => {
  return (
    <Link to={`/cctv/${feed.id}`}>
      <div className="relative bg-gray-900 rounded-lg overflow-hidden cursor-pointer hover:scale-105 transition-transform">
        <img 
          src={feed.image} 
          alt={feed.location}
          className="w-full h-48 object-cover opacity-80"
        />
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-3">
          <div className="flex items-center justify-between">
            <span className="text-white text-sm font-medium">
              {feed.location}
            </span>
            <div className="flex items-center">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse mr-2"></div>
              <span className="text-green-400 text-xs">LIVE</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default CCTVFeed;
