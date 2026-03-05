import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getRestaurants, updateRestaurantAvailability } from '../api/restaurantService';
import type { Restaurant } from '../types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { BuildingStorefrontIcon, PlusCircleIcon, ArrowPathIcon } from '@heroicons/react/24/outline';
import { CheckCircleIcon, XCircleIcon } from '@heroicons/react/24/solid';

export default function RestaurantList() {
    const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [togglingIndex, setTogglingIndex] = useState<number | null>(null);

    const load = () => {
        setLoading(true);
        setError(null);
        getRestaurants()
            .then(setRestaurants)
            .catch(() => setError('Could not load restaurants. Is the backend running?'))
            .finally(() => setLoading(false));
    };

    useEffect(() => { load(); }, []);

    const handleToggle = async (restaurant: Restaurant, index: number) => {
        if (restaurant.number == null) return;
        setTogglingIndex(index);
        const newAvailability = restaurant.benefit_availability_policy === 'ALWAYS' ? 'NEVER' : 'ALWAYS';
        try {
            await updateRestaurantAvailability(restaurant.number, newAvailability);
            load();
        } catch {
            alert('Failed to update availability.');
        } finally {
            setTogglingIndex(null);
        }
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold text-gray-900">Restaurants</h2>
                    <p className="mt-1 text-gray-500">Partner restaurants in the rewards network.</p>
                </div>
                <div className="flex gap-3">
                    <Button variant="secondary" onClick={load} disabled={loading}>
                        <ArrowPathIcon className={`h-4 w-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
                        Refresh
                    </Button>
                    <Link to="/restaurants/new">
                        <Button>
                            <PlusCircleIcon className="h-4 w-4 mr-2" />
                            Add Restaurant
                        </Button>
                    </Link>
                </div>
            </div>

            {/* Error */}
            {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl p-4 text-sm">
                    {error}
                </div>
            )}

            {/* Loading */}
            {loading && !error && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {[1, 2, 3].map(i => (
                        <div key={i} className="h-40 bg-gray-100 rounded-2xl animate-pulse" />
                    ))}
                </div>
            )}

            {/* Empty state */}
            {!loading && !error && restaurants.length === 0 && (
                <Card>
                    <CardContent className="text-center py-16">
                        <BuildingStorefrontIcon className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                        <p className="text-gray-500 font-medium">No restaurants yet.</p>
                        <p className="text-gray-400 text-sm mt-1">Add your first restaurant partner.</p>
                        <Link to="/restaurants/new" className="inline-block mt-4">
                            <Button>Add Restaurant</Button>
                        </Link>
                    </CardContent>
                </Card>
            )}

            {/* List */}
            {!loading && restaurants.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {restaurants.map((r, idx) => {
                        const isAvailable = r.benefit_availability_policy === 'ALWAYS';
                        return (
                            <Card key={idx} className="hover:shadow-xl transition-shadow duration-200">
                                <CardHeader className="pb-3">
                                    <div className="flex items-start justify-between gap-2">
                                        <div className="p-2 bg-indigo-50 rounded-lg">
                                            <BuildingStorefrontIcon className="h-5 w-5 text-indigo-600" />
                                        </div>
                                        <span className={`inline-flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full ${isAvailable ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                                            {isAvailable
                                                ? <><CheckCircleIcon className="h-3.5 w-3.5" /> Active</>
                                                : <><XCircleIcon className="h-3.5 w-3.5" /> Inactive</>
                                            }
                                        </span>
                                    </div>
                                    <CardTitle className="text-lg mt-2">{r.name}</CardTitle>
                                    {r.number != null && (
                                        <CardDescription>Merchant #{r.number}</CardDescription>
                                    )}
                                </CardHeader>
                                <CardContent className="pt-0">
                                    <div className="flex items-center justify-between mb-4">
                                        <span className="text-sm text-gray-500">Benefit rate</span>
                                        <span className="text-2xl font-bold text-indigo-600">{r.benefit_percentage}%</span>
                                    </div>
                                    {r.number != null && (
                                        <Button
                                            variant={isAvailable ? 'secondary' : 'outline'}
                                            size="sm"
                                            className="w-full"
                                            onClick={() => handleToggle(r, idx)}
                                            disabled={togglingIndex === idx}
                                        >
                                            {togglingIndex === idx ? 'Updating...' : isAvailable ? 'Deactivate' : 'Activate'}
                                        </Button>
                                    )}
                                </CardContent>
                            </Card>
                        );
                    })}
                </div>
            )}
        </div>
    );
}