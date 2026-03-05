import { Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import {
    GiftIcon,
    UserPlusIcon,
    UserGroupIcon,
    BuildingStorefrontIcon
} from '@heroicons/react/24/outline';

const features = [
    {
        title: 'Submit Dining',
        description: 'Process a new dining transaction and calculate rewards.',
        icon: GiftIcon,
        href: '/dining',
        cta: 'Process Dining',
    },
    {
        title: 'Create Account',
        description: 'Register a new customer account with a credit card.',
        icon: UserPlusIcon,
        href: '/accounts/new',
        cta: 'Register Account',
    },
    {
        title: 'Manage Beneficiaries',
        description: 'Add beneficiaries to existing accounts for reward distribution.',
        icon: UserGroupIcon,
        href: '/beneficiaries',
        cta: 'Add Beneficiary',
    },
    {
        title: 'New Restaurant',
        description: 'Onboard a new restaurant partner into the rewards network.',
        icon: BuildingStorefrontIcon,
        href: '/restaurants/new',
        cta: 'Create Restaurant',
    },
];

export default function Home() {
    return (
        <div className="space-y-8">
            <div className="md:flex md:items-center md:justify-between">
                <div className="min-w-0 flex-1">
                    <h2 className="text-3xl font-bold leading-7 text-gray-900 sm:truncate sm:text-4xl sm:tracking-tight">
                        Dashboard
                    </h2>
                    <p className="mt-2 text-lg text-gray-500">
                        Welcome to the Reward Dining management portal.
                    </p>
                </div>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-2">
                {features.map((feature) => (
                    <Card key={feature.title} className="hover:shadow-xl transition-shadow duration-300 border-t-4 border-t-indigo-500">
                        <CardHeader className="flex flex-row items-center gap-4 space-y-0">
                            <div className="p-3 bg-indigo-50 rounded-xl">
                                <feature.icon className="h-8 w-8 text-indigo-600" />
                            </div>
                            <div>
                                <CardTitle className="text-xl">{feature.title}</CardTitle>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <CardDescription className="text-base mb-6">
                                {feature.description}
                            </CardDescription>
                            <Link to={feature.href}>
                                <Button className="w-full justify-between group">
                                    {feature.cta}
                                    <span className="group-hover:translate-x-1 transition-transform">→</span>
                                </Button>
                            </Link>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}
