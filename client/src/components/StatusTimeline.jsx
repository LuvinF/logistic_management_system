import React from 'react';
import { FiCheckCircle, FiCircle } from 'react-icons/fi';

function StatusTimeline({ timeline, currentStatus }) {
  const statuses = ['booked', 'picked_up', 'in_transit', 'out_for_delivery', 'delivered'];
  const statusLabels = {
    booked: 'Booked',
    picked_up: 'Picked Up',
    in_transit: 'In Transit',
    out_for_delivery: 'Out for Delivery',
    delivered: 'Delivered',
  };

  return (
    <div className="py-8">
      <h3 className="text-xl font-bold text-dark mb-6">Shipment Status</h3>
      <div className="space-y-6">
        {statuses.map((status, index) => {
          const isCompleted = statuses.indexOf(currentStatus) >= index;
          const timelineItem = timeline?.find((t) => t.status === status);

          return (
            <div key={status} className="flex items-start space-x-4">
              <div className="flex flex-col items-center">
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center ${
                    isCompleted ? 'bg-secondary text-white' : 'bg-lightGray text-gray-400'
                  }`}
                >
                  {isCompleted ? <FiCheckCircle size={24} /> : <FiCircle size={24} />}
                </div>
                {index < statuses.length - 1 && (
                  <div
                    className={`w-1 h-12 mt-2 ${
                      isCompleted ? 'bg-secondary' : 'bg-lightGray'
                    }`}
                  />
                )}
              </div>
              <div className="flex-1 pt-1">
                <h4 className="font-semibold text-dark">{statusLabels[status]}</h4>
                {timelineItem && (
                  <>
                    <p className="text-sm text-gray-600">
                      {new Date(timelineItem.created_at).toLocaleString()}
                    </p>
                    {timelineItem.location && (
                      <p className="text-sm text-gray-500">📍 {timelineItem.location}</p>
                    )}
                    {timelineItem.notes && (
                      <p className="text-sm text-gray-500">{timelineItem.notes}</p>
                    )}
                  </>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default StatusTimeline;