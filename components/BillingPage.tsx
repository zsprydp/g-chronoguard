import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/Card';

const BillingPage: React.FC = () => {
  return (
    <div>
      <h1 className="text-4xl font-serif font-bold tracking-tight text-gray-900 dark:text-white">Billing</h1>
      <p className="mt-2 text-md text-gray-500 dark:text-gray-400">View your invoices and manage payment methods.</p>
      <div className="mt-8">
        <Card>
          <CardHeader>
            <CardTitle>Coming Soon</CardTitle>
            <CardDescription>This section is under construction.</CardDescription>
          </CardHeader>
          <CardContent>
            <p>The billing and subscription management interface will be available here shortly.</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default BillingPage;
