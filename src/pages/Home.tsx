import { Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import {
    GiftIcon,
    UserPlusIcon,
    UserGroupIcon,
    BuildingStorefrontIcon,
    UsersIcon,
    ListBulletIcon,
} from '@heroicons/react/24/outline';

const features = [
    {
        title: 'Submit Dining',
        description: 'Process a new dining transaction and calculate rewards.',
        icon: GiftIcon,
        href: '/dining',
        cta: 'Process Dining',
        color: 'indigo',
    },
    {
        title: 'Accounts',
        description: 'View all registered customer accounts and their beneficiaries.',
        icon: UsersIcon,
        href: '/accounts',
        cta: 'View Accounts',
        color: 'blue',
    },
    {
        title: 'Restaurants',
        description: 'Browse partner restaurants and their benefit rates.',
        icon: ListBulletIcon,
        href: '/restaurants',
        cta: 'View Restaurants',
        color: 'violet',
    },
    {
        title: 'Manage Beneficiaries',
        description: 'Add beneficiaries to existing accounts for reward distribution.',
        icon: UserGroupIcon,
        href: '/beneficiaries',
        cta: 'Add Beneficiary',
        color: 'purple',
    },
    {
        title: 'Create Account',
        description: 'Register a new customer account with a credit card.',
        icon: UserPlusIcon,
        href: '/accounts/new',
        cta: 'Register Account',
        color: 'sky',
    },
    {
        title: 'New Restaurant',
        description: 'Onboard a new restaurant partner into the rewards network.',
        icon: BuildingStorefrontIcon,
        href: '/restaurants/new',
        cta: 'Create Restaurant',
        color: 'teal',
    },
];

export default function Home() {
    return (
        <div className="space-y-8">
            <div>
                <h2 className="text-3xl font-bold text-gray-900">Dashboard</h2>
                <p className="mt-2 text-lg text-gray-500">
                    Welcome to the Reward Dining management portal.
                </p>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {features.map((feature) => (
                    <Card
                        key={feature.title}
                        className="hover:shadow-xl transition-shadow duration-300 border-t-4 border-t-indigo-500"
                    >
                        <CardHeader className="flex flex-row items-center gap-4 space-y-0">
                            <div className="p-3 bg-indigo-50 rounded-xl">
                                <feature.icon className="h-7 w-7 text-indigo-600" />
                            </div>
                            <CardTitle className="text-lg">{feature.title}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <CardDescription className="text-sm mb-5">
                                {feature.description}
                            </CardDescription>
                            <Link to={feature.href}>
                                <Button className="w-full justify-between group" size="sm">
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