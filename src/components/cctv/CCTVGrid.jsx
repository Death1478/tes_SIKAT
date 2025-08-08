import React from 'react';
import CCTVFeed from './CCTVFeed';

const CCTVGrid = ({ feeds }) => {
  return (
    <div className="grid grid-cols-2 gap-4">
      {feeds.map((feed) => (
        <CCTVFeed key={feed.id} feed={feed} />
      ))}
    </div>
  );
};

export default CCTVGrid;
