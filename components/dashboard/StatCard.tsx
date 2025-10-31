
import React from 'react';
import Card from '../common/Card';

interface StatCardProps {
  title: string;
  value: string | number;
  color: string;
  icon?: React.ReactNode;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, color, icon }) => {
  return (
    <Card className="p-4 flex-1 relative">
      <div>
          <p className="text-sm font-medium text-gray-500 truncate">{title}</p>
          <p className={`text-2xl font-semibold text-gray-900 mt-1`}>{value}</p>
      </div>
       <div className={`absolute top-4 right-4 h-3 w-3 rounded-full ${color}`} />
    </Card>
  );
};

export default StatCard;
