import { Link, Outlet, useLocation } from 'react-router-dom';
import {
    HomeIcon,
    PlusCircleIcon,
    UserGroupIcon,
    BuildingStorefrontIcon,
    GiftIcon,
    UsersIcon,
} from '@heroicons/react/24/outline';
import { clsx } from 'clsx';

const navigation = [
    { name: 'Dashboard', href: '/', icon: HomeIcon },
    { name: 'Dining Reward', href: '/dining', icon: GiftIcon },
    { name: 'Accounts', href: '/accounts', icon: UsersIcon },
    { name: 'Beneficiaries', href: '/beneficiaries', icon: UserGroupIcon },
    { name: 'Restaurants', href: '/restaurants', icon: BuildingStorefrontIcon },
    { name: 'New Account', href: '/accounts/new', icon: PlusCircleIcon },
    { name: 'New Restaurant', href: '/restaurants/new', icon: BuildingStorefrontIcon },
];

// Visible nav items (the rest are accessible via links within pages)
const primaryNav = [
    { name: 'Dashboard', href: '/', icon: HomeIcon },
    { name: 'Dining Reward', href: '/dining', icon: GiftIcon },
    { name: 'Accounts', href: '/accounts', icon: UsersIcon },
    { name: 'Beneficiaries', href: '/beneficiaries', icon: UserGroupIcon },
    { name: 'Restaurants', href: '/restaurants', icon: BuildingStorefrontIcon },
];

export default function Layout() {
    const location = useLocation();

    // Active check: exact for /, prefix for others
    const isActive = (href: string) =>
        href === '/' ? location.pathname === '/' : location.pathname.startsWith(href);

    return (
        <div className="min-h-screen bg-gray-50 flex font-sans">
            {/* Sidebar */}
            <div className="hidden md:flex md:w-64 md:flex-col fixed inset-y-0 bg-white border-r border-gray-200 z-50">
                <div className="flex-1 flex flex-col min-h-0">
                    <div className="flex items-center h-16 flex-shrink-0 px-4 border-b border-gray-100">
                        <div className="h-8 w-8 bg-indigo-600 rounded-lg flex items-center justify-center mr-3">
                            <span className="text-white font-bold text-lg">R</span>
                        </div>
                        <h1 className="text-xl font-bold text-gray-900 tracking-tight">Reward Dining</h1>
                    </div>
                    <nav className="flex-1 px-2 py-4 space-y-1">
                        {primaryNav.map((item) => {
                            const active = isActive(item.href);
                            return (
                                <Link
                                    key={item.name}
                                    to={item.href}
                                    className={clsx(
                                        active
                                            ? 'bg-indigo-50 text-indigo-600'
                                            : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900',
                                        'group flex items-center px-3 py-2.5 text-sm font-medium rounded-xl transition-all duration-200'
                                    )}
                                >
                                    <item.icon
                                        className={clsx(
                                            active ? 'text-indigo-600' : 'text-gray-400 group-hover:text-gray-500',
                                            'mr-3 flex-shrink-0 h-5 w-5'
                                        )}
                                        aria-hidden="true"
                                    />
                                    {item.name}
                                </Link>
                            );
                        })}
                    </nav>
                </div>
                <div className="flex-shrink-0 flex border-t border-gray-200 p-4">
                    <div>
                        <p className="text-xs font-medium text-gray-500">Plan Epargne Restaurant</p>
                        <p className="text-xs text-gray-400">Microservices Demo</p>
                    </div>
                </div>
            </div>

            {/* Main content */}
            <div className="flex flex-col flex-1 md:pl-64">
                <main className="flex-1 py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}