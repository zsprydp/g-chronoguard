
import React from 'react';
import type { Appointment } from '../types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/Card';

interface AppointmentListProps {
  appointments: Appointment[];
}

const AppointmentList: React.FC<AppointmentListProps> = ({ appointments }) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Upcoming Appointments</CardTitle>
        <CardDescription>You have {appointments.length} appointments scheduled for today.</CardDescription>
      </CardHeader>
      <CardContent className="p-0">
        <ul role="list" className="divide-y divide-gray-200 dark:divide-gray-700">
          {appointments.map((appointment) => (
            <li key={appointment.id} className="flex items-center justify-between px-6 py-4 hover:bg-gray-50 dark:hover:bg-gray-800/70 transition-colors duration-150">
                <div className="flex items-center min-w-0">
                    <img className="h-10 w-10 rounded-full" src={appointment.avatarUrl} alt="" />
                    <div className="ml-4">
                        <p className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">{appointment.clientName}</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400 truncate">{appointment.service}</p>
                    </div>
                </div>
                <div className="text-right">
                    <p className="text-sm font-medium text-gray-900 dark:text-gray-100">{appointment.time}</p>
                    <a href="#" className="text-sm text-primary hover:text-primary-700 dark:hover:text-primary-400">
                        Details
                    </a>
                </div>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
};

export default AppointmentList;
