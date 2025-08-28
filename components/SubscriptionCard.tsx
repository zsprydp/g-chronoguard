import React from 'react';
import type { Subscription } from '../types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/Card';
import { CheckCircleIcon } from './icons';

interface SubscriptionCardProps {
    subscription: Subscription;
}

const SubscriptionCard: React.FC<SubscriptionCardProps> = ({ subscription }) => {
    const usagePercentage = (subscription.usage.current / subscription.usage.limit) * 100;
  
    return (
    <Card>
        <CardHeader>
            <CardTitle>Subscription Status</CardTitle>
            <CardDescription>Manage your plan and usage.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Current Plan</p>
                    <p className="text-lg font-semibold text-gray-800 dark:text-gray-100">{subscription.plan}</p>
                </div>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300">
                    <CheckCircleIcon className="-ml-0.5 mr-1.5 h-4 w-4" />
                    {subscription.status}
                </span>
            </div>

            <div>
                <div className="flex justify-between text-sm font-medium text-gray-500 dark:text-gray-400 mb-2">
                    <span>{subscription.usage.unit} Usage</span>
                    <span>{subscription.usage.current} / {subscription.usage.limit}</span>
                </div>
                <div className="w-full bg-gray-200/80 dark:bg-gray-700 rounded-full h-2.5">
                    <div className="bg-primary h-2.5 rounded-full" style={{ width: `${usagePercentage}%` }}></div>
                </div>
            </div>

            <p className="text-sm text-center text-gray-500 dark:text-gray-400">
                Your plan renews on {subscription.renewalDate}.
            </p>

            <button
                type="button"
                className="w-full text-white bg-primary hover:bg-opacity-90 focus:ring-4 focus:ring-primary-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-primary dark:hover:bg-opacity-90 dark:focus:ring-primary-800 transition-colors duration-150"
            >
                Manage Subscription
            </button>
        </CardContent>
    </Card>
  );
};

export default SubscriptionCard;