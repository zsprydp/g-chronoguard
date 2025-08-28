import React, { useState, useEffect } from 'react';
import type { Stat, Appointment, Subscription, MonthlyGoal } from '../types';
import StatCard from './StatCard';
import SubscriptionCard from './SubscriptionCard';
import AppointmentList from './AppointmentList';
import MonthlyGoalCard from './MonthlyGoalCard';
import { CurrencyDollarIcon, UsersIcon, CalendarDaysIcon, ChartBarIcon } from './icons';

// Mock data as there's no backend
const mockStats: Stat[] = [
    { title: 'Total Revenue', value: '$12,450', change: '+11.01%', changeType: 'increase', icon: CurrencyDollarIcon },
    { title: 'New Clients', value: '82', change: '+5.2%', changeType: 'increase', icon: UsersIcon },
    { title: 'Upcoming Appointments', value: '23', change: '-2.8%', changeType: 'decrease', icon: CalendarDaysIcon },
    { title: 'Completed Sessions', value: '147', change: '+8.3%', changeType: 'increase', icon: ChartBarIcon },
];

const mockAppointments: Appointment[] = [
    { id: '1', clientName: 'Liam Johnson', service: 'Initial Consultation', time: '10:00 AM', avatarUrl: 'https://picsum.photos/id/1005/100/100' },
    { id: '2', clientName: 'Olivia Smith', service: 'Follow-up Session', time: '11:30 AM', avatarUrl: 'https://picsum.photos/id/1011/100/100' },
    { id: '3', clientName: 'Noah Williams', service: 'Project Kickoff', time: '1:00 PM', avatarUrl: 'https://picsum.photos/id/1012/100/100' },
    { id: '4', clientName: 'Emma Brown', service: 'Final Review', time: '3:45 PM', avatarUrl: 'https://picsum.photos/id/1025/100/100' },
];

const mockSubscription: Subscription = {
    plan: 'Professional Plan',
    status: 'Active',
    renewalDate: 'October 25, 2024',
    usage: {
        current: 68,
        limit: 100,
        unit: 'Clients'
    }
};

interface DashboardProps {
    goal: MonthlyGoal;
}

const Dashboard: React.FC<DashboardProps> = ({ goal }) => {
    const [stats, setStats] = useState<Stat[]>([]);
    const [appointments, setAppointments] = useState<Appointment[]>([]);
    const [subscription, setSubscription] = useState<Subscription | null>(null);

    useEffect(() => {
        // In a real app, you would fetch this data from an API
        setStats(mockStats);
        setAppointments(mockAppointments);
        setSubscription(mockSubscription);
    }, []);

    if (!subscription) {
        return <div>Loading...</div>; // Or a proper loading skeleton
    }

  return (
    <div className="space-y-8">
        <div>
            <h1 className="text-4xl font-serif font-bold tracking-tight text-gray-900 dark:text-white">Good morning, Jane!</h1>
            <p className="mt-2 text-md text-gray-500 dark:text-gray-400">Here's a summary of your business activities.</p>
        </div>
      
        {/* Stats Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat) => (
                <StatCard key={stat.title} {...stat} />
            ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            <div className="lg:col-span-2">
                <AppointmentList appointments={appointments} />
            </div>
            <div className="lg:col-span-1 space-y-8">
                <MonthlyGoalCard goal={goal} />
                <SubscriptionCard subscription={subscription} />
            </div>
        </div>
    </div>
  );
};

export default Dashboard;