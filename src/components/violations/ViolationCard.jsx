import React from 'react';
import { MapPin, Calendar, AlertCircle } from 'lucide-react';
import StatusBadge from '../common/StatusBadge';

const ViolationCard = ({ violation }) => {
  return (
    <div className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
      <div className="flex items-start gap-4">
        <div className="w-20 h-20 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
          {violation.image ? (
            <img
              src={violation.image}
              alt="Vehicle"
              className="w-15 h-15 object-cover rounded-sm"
            />
          ) : (
            <div className="w-12 h-8 bg-green-500 rounded-sm flex items-center justify-center">
              <span className="text-white text-xs font-bold">CAR</span>
            </div>
          )}
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="font-semibold text-gray-800">
              License Plate: {violation.licensePlate}
            </span>
            <StatusBadge status={violation.status} />
          </div>
          
          <div className="flex items-center text-gray-600 text-sm mb-1">
            <MapPin className="w-4 h-4 mr-1" />
            <span className="truncate">{violation.location}</span>
          </div>
          
          <div className="flex items-center text-gray-600 text-sm mb-2">
            <Calendar className="w-4 h-4 mr-1" />
            <span>{violation.time}</span>
          </div>
          
          <div className="flex items-center text-red-600 text-sm">
            <AlertCircle className="w-4 h-4 mr-1" />
            <span className="font-medium">{violation.violation}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViolationCard;
