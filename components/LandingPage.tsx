import React from 'react';
import type { Feature, PricingPlan } from '../types';
import Header from './Header';
import Footer from './Footer';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/Card';
import { ShieldCheckIcon, BookOpenIcon, SparklesIcon, ArrowRightIcon, CheckIcon } from './icons';

interface LandingPageProps {
    onSignInClick: () => void;
}

const features: Feature[] = [
    {
        icon: BookOpenIcon,
        name: 'Effortless Scheduling',
        description: 'Manage your appointments with an intuitive calendar. Avoid double bookings and keep your day organized seamlessly.',
    },
    {
        icon: ShieldCheckIcon,
        name: 'Secure Client Records',
        description: 'Keep detailed, confidential client notes and history in one secure, easily accessible place. Built with privacy in mind.',
    },
    {
        icon: SparklesIcon,
        name: 'Automated Reminders',
        description: 'Reduce no-shows with automated email and SMS reminders for your clients. Set it once and let it work for you.',
    },
];

const pricingPlans: PricingPlan[] = [
    {
        name: 'Solo',
        price: '$29',
        description: 'For the individual practitioner.',
        features: ['Up to 50 Clients', 'Appointment Scheduling', 'Basic Reporting', 'Email Support'],
        isPopular: false,
    },
    {
        name: 'Pro',
        price: '$79',
        description: 'For growing businesses.',
        features: ['Up to 200 Clients', 'Automated Reminders', 'Advanced Reporting', 'Priority Support'],
        isPopular: true,
    },
    {
        name: 'Enterprise',
        price: 'Contact Us',
        description: 'For large-scale operations.',
        features: ['Unlimited Clients', 'API Access', 'Dedicated Account Manager', 'Custom Integrations'],
        isPopular: false,
    },
];


const LandingPage: React.FC<LandingPageProps> = ({ onSignInClick }) => {
    return (
        <div className="bg-background text-gray-800 font-sans">
            <Header onSignInClick={onSignInClick} />

            <main>
                {/* Hero Section */}
                <section className="py-20 sm:py-32">
                    <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold tracking-tight text-gray-900">
                            Reclaim Your Time. Perfect Your Craft.
                        </h1>
                        <p className="mt-6 text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto">
                            ChronoGuard Pro is the elegant, all-in-one solution for professionals who value their time.
                            Streamline your scheduling, manage client relationships, and focus on what you do best.
                        </p>
                        <div className="mt-10">
                            <button
                                onClick={onSignInClick}
                                className="inline-flex items-center text-white bg-primary hover:bg-opacity-90 focus:ring-4 focus:ring-primary-300 font-medium rounded-lg text-lg px-8 py-4 text-center transition-colors duration-150"
                            >
                                Get Started Today
                                <ArrowRightIcon className="ml-2 h-5 w-5" />
                            </button>
                        </div>
                    </div>
                </section>

                {/* Features Section */}
                <section id="features" className="py-20 sm:py-24 bg-white/70">
                    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center">
                            <h2 className="text-base font-semibold text-primary tracking-wider uppercase">Features</h2>
                            <p className="mt-2 text-3xl sm:text-4xl font-serif font-bold text-gray-900">
                                Designed for the Discerning Professional
                            </p>
                        </div>
                        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
                            {features.map((feature) => (
                                <div key={feature.name} className="text-center">
                                    <div className="flex items-center justify-center h-12 w-12 rounded-md bg-primary text-white mx-auto">
                                        <feature.icon className="h-6 w-6" />
                                    </div>
                                    <h3 className="mt-5 text-lg font-semibold font-serif text-gray-900">{feature.name}</h3>
                                    <p className="mt-2 text-base text-gray-600">{feature.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Pricing Section */}
                <section id="pricing" className="py-20 sm:py-24">
                    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center">
                            <h2 className="text-base font-semibold text-primary tracking-wider uppercase">Pricing</h2>
                            <p className="mt-2 text-3xl sm:text-4xl font-serif font-bold text-gray-900">
                                A Plan for Every Ambition
                            </p>
                        </div>
                        <div className="mt-16 grid gap-8 lg:grid-cols-3">
                            {pricingPlans.map((plan) => (
                                <Card key={plan.name} className={`flex flex-col ${plan.isPopular ? 'border-primary border-2' : ''}`}>
                                    {plan.isPopular && (
                                        <div className="bg-primary text-center text-white text-sm font-semibold py-1 rounded-t-lg -mt-px">Most Popular</div>
                                    )}
                                    <CardHeader className="text-center">
                                        <CardTitle className="!text-2xl">{plan.name}</CardTitle>
                                        <CardDescription className="mt-2">{plan.description}</CardDescription>
                                    </CardHeader>
                                    <CardContent className="flex-grow flex flex-col">
                                        <div className="text-center my-4">
                                            <span className="text-5xl font-bold text-gray-900">{plan.price}</span>
                                            {plan.price.startsWith('$') && <span className="text-lg text-gray-500">/ month</span>}
                                        </div>
                                        <ul className="space-y-4 my-6">
                                            {plan.features.map((feature) => (
                                                <li key={feature} className="flex items-start">
                                                    <CheckIcon className="h-6 w-6 text-green-500 mr-2 flex-shrink-0" />
                                                    <span className="text-gray-600">{feature}</span>
                                                </li>
                                            ))}
                                        </ul>
                                        <button onClick={onSignInClick} className={`w-full mt-auto font-medium rounded-lg text-sm px-5 py-3 text-center transition-colors duration-150 ${plan.isPopular ? 'text-white bg-primary hover:bg-opacity-90' : 'bg-primary/20 hover:bg-primary/30 text-gray-800'}`}>
                                            {plan.name === 'Enterprise' ? 'Contact Sales' : 'Choose Plan'}
                                        </button>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </div>
                </section>
                
                {/* About Section */}
                <section id="about" className="py-20 sm:py-24 bg-primary/5">
                     <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="max-w-3xl mx-auto text-center">
                             <h2 className="text-3xl sm:text-4xl font-serif font-bold text-gray-900">
                                From Passion to Profession
                            </h2>
                            <p className="mt-4 text-lg text-gray-600">
                                ChronoGuard Pro was born from a simple belief: technology should serve craftsmanship, not complicate it. We are a small team dedicated to creating software that is not only powerful and reliable but also a pleasure to use. We believe in quiet efficiency and timeless design, so you can dedicate your energy to the work that truly matters.
                            </p>
                        </div>
                     </div>
                </section>

            </main>

            <Footer />
        </div>
    );
};

export default LandingPage;