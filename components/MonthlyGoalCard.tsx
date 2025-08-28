import React from 'react';
import type { MonthlyGoal } from '../types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/Card';

interface MonthlyGoalCardProps {
    goal: MonthlyGoal;
}

const MonthlyGoalCard: React.FC<MonthlyGoalCardProps> = ({ goal }) => {
    const percentage = Math.round((goal.current / goal.goal) * 100);
    const formatter = new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: goal.currency,
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    });

    return (
        <Card>
            <CardHeader>
                <CardTitle>{goal.title}</CardTitle>
                <CardDescription>Your progress towards this month's financial target.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="w-full bg-gray-200/80 dark:bg-gray-700 rounded-full h-3">
                    <div className="bg-primary h-3 rounded-full" style={{ width: `${percentage}%` }}></div>
                </div>
                <div className="text-center">
                    <p className="text-2xl font-bold text-gray-800 dark:text-gray-100">{formatter.format(goal.current)}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Revenue Goal: {formatter.format(goal.goal)}</p>
                </div>
                <button
                    type="button"
                    className="w-full text-gray-800 bg-primary/20 hover:bg-primary/30 focus:ring-4 focus:ring-primary-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:text-gray-100 dark:bg-primary/30 dark:hover:bg-primary/40 dark:focus:ring-primary-800 transition-colors duration-150"
                >
                    Add Transaction
                </button>
            </CardContent>
        </Card>
    );
};

export default MonthlyGoalCard;