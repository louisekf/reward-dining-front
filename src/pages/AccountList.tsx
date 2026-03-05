import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getAccounts } from '../api/accountService';
import type { Account } from '../types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { UserCircleIcon, PlusCircleIcon, ArrowPathIcon, CreditCardIcon } from '@heroicons/react/24/outline';

export default function AccountList() {
    const [accounts, setAccounts] = useState<Account[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const load = () => {
        setLoading(true);
        setError(null);
        getAccounts()
            .then(setAccounts)
            .catch(() => setError('Could not load accounts. Is the backend running?'))
            .finally(() => setLoading(false));
    };

    useEffect(() => { load(); }, []);

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold text-gray-900">Accounts</h2>
                    <p className="mt-1 text-gray-500">All registered customer accounts.</p>
                </div>
                <div className="flex gap-3">
                    <Button variant="secondary" onClick={load} disabled={loading}>
                        <ArrowPathIcon className={`h-4 w-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
                        Refresh
                    </Button>
                    <Link to="/accounts/new">
                        <Button>
                            <PlusCircleIcon className="h-4 w-4 mr-2" />
                            New Account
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

            {/* Loading skeletons */}
            {loading && !error && (
                <div className="space-y-3">
                    {[1, 2, 3, 4].map(i => (
                        <div key={i} className="h-20 bg-gray-100 rounded-2xl animate-pulse" />
                    ))}
                </div>
            )}

            {/* Empty state */}
            {!loading && !error && accounts.length === 0 && (
                <Card>
                    <CardContent className="text-center py-16">
                        <UserCircleIcon className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                        <p className="text-gray-500 font-medium">No accounts registered yet.</p>
                        <Link to="/accounts/new" className="inline-block mt-4">
                            <Button>Create First Account</Button>
                        </Link>
                    </CardContent>
                </Card>
            )}

            {/* Table-style list */}
            {!loading && accounts.length > 0 && (
                <Card>
                    <div className="divide-y divide-gray-100">
                        {accounts.map((acc, idx) => (
                            <div
                                key={idx}
                                className="flex items-center justify-between px-6 py-4 hover:bg-gray-50 transition-colors"
                            >
                                <div className="flex items-center gap-4">
                                    <div className="h-10 w-10 bg-indigo-100 rounded-full flex items-center justify-center">
                                        <UserCircleIcon className="h-6 w-6 text-indigo-600" />
                                    </div>
                                    <div>
                                        <p className="font-semibold text-gray-900">{acc.owner}</p>
                                        <p className="text-sm text-gray-500">Account #{acc.account_number}</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-6">
                                    {acc.credit_card_number && (
                                        <div className="hidden sm:flex items-center gap-2 text-sm text-gray-400">
                                            <CreditCardIcon className="h-4 w-4" />
                                            <span>****{acc.credit_card_number.slice(-4)}</span>
                                        </div>
                                    )}
                                    {acc.benefits != null && (
                                        <div className="text-right hidden md:block">
                                            <p className="text-xs text-gray-400">Total Benefits</p>
                                            <p className="font-bold text-indigo-600">${acc.benefits.toFixed(2)}</p>
                                        </div>
                                    )}
                                    <Link to={`/accounts/${acc.account_number}`}>
                                        <Button variant="secondary" size="sm">View →</Button>
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                </Card>
            )}

            {/* Count badge */}
            {!loading && accounts.length > 0 && (
                <p className="text-sm text-gray-400 text-right">{accounts.length} account{accounts.length !== 1 ? 's' : ''}</p>
            )}
        </div>
    );
}