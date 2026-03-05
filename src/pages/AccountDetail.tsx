import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getAccount, getBeneficiaries } from '../api/accountService';
import type { Account, Beneficiary } from '../types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import {
    UserCircleIcon,
    CreditCardIcon,
    UserGroupIcon,
    ArrowLeftIcon,
    CheckCircleIcon,
    ExclamationTriangleIcon,
} from '@heroicons/react/24/outline';

export default function AccountDetail() {
    const { accountNumber } = useParams<{ accountNumber: string }>();
    const [account, setAccount] = useState<Account | null>(null);
    const [beneficiaries, setBeneficiaries] = useState<Beneficiary[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!accountNumber) return;
        setLoading(true);
        Promise.all([
            getAccount(accountNumber),
            getBeneficiaries(accountNumber),
        ])
            .then(([acc, bens]) => {
                setAccount(acc);
                setBeneficiaries(bens);
            })
            .catch(() => setError('Could not load account details.'))
            .finally(() => setLoading(false));
    }, [accountNumber]);

    const totalPercentage = beneficiaries.reduce((sum, b) => sum + b.percentage, 0);
    const isValid = totalPercentage === 100;

    if (loading) {
        return (
            <div className="max-w-3xl mx-auto space-y-4">
                <div className="h-40 bg-gray-100 rounded-2xl animate-pulse" />
                <div className="h-60 bg-gray-100 rounded-2xl animate-pulse" />
            </div>
        );
    }

    if (error || !account) {
        return (
            <div className="max-w-3xl mx-auto">
                <Card>
                    <CardContent className="text-center py-16">
                        <p className="text-red-500">{error || 'Account not found.'}</p>
                        <Link to="/accounts" className="inline-block mt-4">
                            <Button variant="secondary">← Back to Accounts</Button>
                        </Link>
                    </CardContent>
                </Card>
            </div>
        );
    }

    return (
        <div className="max-w-3xl mx-auto space-y-6">
            {/* Back button */}
            <Link to="/accounts" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-gray-900 transition-colors">
                <ArrowLeftIcon className="h-4 w-4" />
                Back to Accounts
            </Link>

            {/* Account Info Card */}
            <Card>
                <CardHeader>
                    <div className="flex items-start justify-between gap-4">
                        <div className="flex items-center gap-4">
                            <div className="h-14 w-14 bg-indigo-100 rounded-2xl flex items-center justify-center">
                                <UserCircleIcon className="h-8 w-8 text-indigo-600" />
                            </div>
                            <div>
                                <CardTitle className="text-2xl">{account.owner}</CardTitle>
                                <CardDescription>Account #{account.account_number}</CardDescription>
                            </div>
                        </div>
                        {/* Validity badge */}
                        <span className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full ${isValid ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                            {isValid
                                ? <><CheckCircleIcon className="h-4 w-4" /> Valid</>
                                : <><ExclamationTriangleIcon className="h-4 w-4" /> Allocation incomplete</>
                            }
                        </span>
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div className="bg-gray-50 rounded-xl p-4">
                            <div className="flex items-center gap-2 mb-1">
                                <CreditCardIcon className="h-4 w-4 text-gray-400" />
                                <span className="text-xs text-gray-500 uppercase tracking-wide font-medium">Credit Card</span>
                            </div>
                            <p className="font-semibold text-gray-900 text-sm">
                                {account.credit_card_number
                                    ? `****${account.credit_card_number.slice(-4)}`
                                    : '—'}
                            </p>
                        </div>
                        <div className="bg-gray-50 rounded-xl p-4">
                            <div className="flex items-center gap-2 mb-1">
                                <UserGroupIcon className="h-4 w-4 text-gray-400" />
                                <span className="text-xs text-gray-500 uppercase tracking-wide font-medium">Beneficiaries</span>
                            </div>
                            <p className="font-semibold text-gray-900">{beneficiaries.length}</p>
                        </div>
                        <div className="bg-indigo-50 rounded-xl p-4">
                            <div className="mb-1">
                                <span className="text-xs text-indigo-500 uppercase tracking-wide font-medium">Total Benefits</span>
                            </div>
                            <p className="font-bold text-indigo-700 text-lg">
                                ${(account.benefits ?? 0).toFixed(2)}
                            </p>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Beneficiaries Card */}
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0">
                    <div>
                        <CardTitle>Beneficiaries</CardTitle>
                        <CardDescription>
                            Total allocation: {' '}
                            <span className={`font-bold ${isValid ? 'text-green-600' : 'text-amber-600'}`}>
                                {totalPercentage}%
                            </span>
                            {' '}/ 100%
                        </CardDescription>
                    </div>
                    <Link to="/beneficiaries">
                        <Button size="sm" variant="outline">+ Add Beneficiary</Button>
                    </Link>
                </CardHeader>
                <CardContent>
                    {beneficiaries.length === 0 ? (
                        <div className="text-center py-10">
                            <UserGroupIcon className="h-10 w-10 text-gray-200 mx-auto mb-3" />
                            <p className="text-gray-400 text-sm">No beneficiaries for this account.</p>
                            <Link to="/beneficiaries" className="inline-block mt-3">
                                <Button size="sm">Add First Beneficiary</Button>
                            </Link>
                        </div>
                    ) : (
                        <div className="space-y-3">
                            {/* Allocation bar */}
                            <div className="w-full bg-gray-100 rounded-full h-2.5 mb-5 overflow-hidden">
                                <div
                                    className={`h-2.5 rounded-full transition-all duration-500 ${isValid ? 'bg-green-500' : 'bg-amber-400'}`}
                                    style={{ width: `${Math.min(totalPercentage, 100)}%` }}
                                />
                            </div>
                            {beneficiaries.map((b, idx) => (
                                <div key={idx} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                                    <div className="flex items-center gap-3">
                                        <div className="h-9 w-9 bg-white border border-gray-200 rounded-full flex items-center justify-center text-sm font-bold text-indigo-600">
                                            {b.name.charAt(0).toUpperCase()}
                                        </div>
                                        <div>
                                            <p className="font-medium text-gray-900">{b.name}</p>
                                            {b.savings != null && (
                                                <p className="text-xs text-gray-400">
                                                    Savings: ${b.savings.toFixed(2)}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <span className="inline-block bg-indigo-100 text-indigo-700 font-bold px-3 py-1 rounded-full text-sm">
                                            {b.percentage}%
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}