import React, { useState } from 'react';
import type { MonthlyGoal } from '../types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from './ui/Card';

interface SettingsPageProps {
    currentGoal: MonthlyGoal;
    onGoalUpdate: (newGoal: number) => void;
}

const SettingsPage: React.FC<SettingsPageProps> = ({ currentGoal, onGoalUpdate }) => {
    const [goalAmount, setGoalAmount] = useState(currentGoal.goal.toString());
    const [saved, setSaved] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const newGoal = parseFloat(goalAmount);
        if (!isNaN(newGoal) && newGoal > 0) {
            onGoalUpdate(newGoal);
            setSaved(true);
            setTimeout(() => setSaved(false), 2000); // Hide message after 2s
        }
    };

    return (
        <div>
            <h1 className="text-4xl font-serif font-bold tracking-tight text-gray-900 dark:text-white">Settings</h1>
            <p className="mt-2 text-md text-gray-500 dark:text-gray-400">Configure your account and application preferences.</p>
            <div className="mt-8 max-w-2xl">
                <form onSubmit={handleSubmit}>
                    <Card>
                        <CardHeader>
                            <CardTitle>Financial Settings</CardTitle>
                            <CardDescription>Manage your financial goals and reporting settings.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div>
                                <label htmlFor="monthly-goal" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                    Monthly Revenue Goal ($)
                                </label>
                                <div className="mt-1">
                                    <input
                                        type="number"
                                        id="monthly-goal"
                                        name="monthly-goal"
                                        value={goalAmount}
                                        onChange={(e) => setGoalAmount(e.target.value)}
                                        min="0"
                                        step="1"
                                        className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm bg-white text-gray-900 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
                                        placeholder="e.g., 15000"
                                    />
                                </div>
                                <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                                    Set the target revenue you aim to achieve each month. This will be reflected on your dashboard.
                                </p>
                            </div>
                        </CardContent>
                        <CardFooter className="flex justify-between items-center">
                            <div className="text-sm text-green-600 dark:text-green-400 transition-opacity duration-300" style={{ opacity: saved ? 1 : 0 }}>
                                Settings saved successfully!
                            </div>
                            <button
                                type="submit"
                                className="text-white bg-primary hover:bg-opacity-90 focus:ring-4 focus:ring-primary-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-primary dark:hover:bg-opacity-90 dark:focus:ring-primary-800 transition-colors duration-150"
                            >
                                Save Changes
                            </button>
                        </CardFooter>
                    </Card>
                </form>
            </div>
        </div>
    );
};

export default SettingsPage;