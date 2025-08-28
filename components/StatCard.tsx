import React from 'react';
import type { Stat as StatType } from '../types';
import { Card, CardContent, CardHeader, CardTitle } from './ui/Card';
import { ArrowTrendingUpIcon, ArrowTrendingDownIcon } from './icons';

const StatCard: React.FC<StatType> = ({ title, value, change, changeType, icon: Icon }) => {
  const isIncrease = changeType === 'increase';
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 !p-6">
        <CardTitle className="!text-sm !font-medium text-gray-500 dark:text-gray-400 font-sans">{title}</CardTitle>
        <Icon className="h-5 w-5 text-gray-400 dark:text-gray-500" />
      </CardHeader>
      <CardContent className="!p-6 pt-0">
        <div className="text-3xl font-bold text-gray-900 dark:text-gray-50">{value}</div>
        <div className="flex items-center text-xs text-gray-500 dark:text-gray-400 mt-2">
          <span className={`flex items-center font-medium ${isIncrease ? 'text-green-500' : 'text-red-500'}`}>
            {isIncrease ? 
                <ArrowTrendingUpIcon className="h-4 w-4 mr-1"/> : 
                <ArrowTrendingDownIcon className="h-4 w-4 mr-1"/>
            }
            {change}
          </span>
          <span className="ml-1">from last month</span>
        </div>
      </CardContent>
    </Card>
  );
};

export default StatCard;