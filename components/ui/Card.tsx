import React from 'react';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

const Card: React.FC<CardProps> = ({ className, children, ...props }) => (
  <div
    className={`bg-white/80 dark:bg-gray-800/50 rounded-xl border border-gray-200/80 dark:border-gray-700/60 ${className}`}
    {...props}
  >
    {children}
  </div>
);

const CardHeader: React.FC<CardProps> = ({ className, children, ...props }) => (
  <div className={`p-6 border-b border-gray-200/80 dark:border-gray-700/60 ${className}`} {...props}>
    {children}
  </div>
);

const CardTitle: React.FC<React.HTMLAttributes<HTMLHeadingElement>> = ({ className, children, ...props }) => (
  <h3 className={`font-serif text-lg font-semibold text-gray-800 dark:text-gray-100 ${className}`} {...props}>
    {children}
  </h3>
);

const CardDescription: React.FC<React.HTMLAttributes<HTMLParagraphElement>> = ({ className, children, ...props }) => (
    <p className={`text-sm text-gray-500 dark:text-gray-400 ${className}`} {...props}>
      {children}
    </p>
  );

const CardContent: React.FC<CardProps> = ({ className, children, ...props }) => (
  <div className={`p-6 ${className}`} {...props}>
    {children}
  </div>
);

const CardFooter: React.FC<CardProps> = ({ className, children, ...props }) => (
  <div className={`p-6 border-t border-gray-200/80 dark:border-gray-700/60 ${className}`} {...props}>
    {children}
  </div>
);

export { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter };