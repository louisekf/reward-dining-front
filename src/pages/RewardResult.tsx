import { useEffect, useState } from 'react';
import { useParams, useLocation, Link } from 'react-router-dom';
import { getReward } from '../api/rewardService';
import type { RewardDTO, Confirmation } from '../types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { CheckCircleIcon, CurrencyDollarIcon, ClockIcon, ArrowPathIcon } from '@heroicons/react/24/solid';

export default function RewardResult() {
    const { id } = useParams<{ id: string }>();
    const location = useLocation();
    const [reward, setReward] = useState<RewardDTO | null>(null);
    const [confirmation] = useState<Confirmation | null>(location.state?.confirmation || null);
    const [loading, setLoading] = useState(!confirmation); // Loading if no initial confirmation state

    useEffect(() => {
        if (id) {
            getReward(Number(id)).then(setReward).catch(console.error).finally(() => setLoading(false));
        }
    }, [id]);

    if (loading) {
        return <div className="text-center py-20 text-indigo-600">Loading reward details...</div>;
    }

    return (
        <div className="max-w-3xl mx-auto space-y-6">
            <div className="text-center space-y-2">
                <CheckCircleIcon className="h-16 w-16 text-green-500 mx-auto" />
                <h2 className="text-3xl font-bold text-gray-900">Reward Confirmed!</h2>
                <p className="text-lg text-gray-600">Transaction successfully processed.</p>
            </div>

            <Card className="border-green-100 shadow-xl shadow-green-50">
                <CardHeader className="bg-green-50/50 border-b border-green-50">
                    <CardTitle className="flex justify-between items-center text-green-900">
                        <span>Confirmation #{id}</span>
                        {reward && <span className="text-2xl font-bold text-green-700">${reward.reward_amount.toFixed(2)}</span>}
                    </CardTitle>
                    <CardDescription>
                        Merchant #{reward?.merchant_number || '...'}
                    </CardDescription>
                </CardHeader>
                <CardContent className="pt-6 space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="p-4 bg-gray-50 rounded-xl flex items-center gap-3">
                            <CurrencyDollarIcon className="h-8 w-8 text-indigo-500" />
                            <div>
                                <p className="text-sm text-gray-500">Total Reward</p>
                                <p className="font-bold text-lg">{reward ? `$${reward.reward_amount.toFixed(2)}` : 'Wait...'}</p>
                            </div>
                        </div>
                        <div className="p-4 bg-gray-50 rounded-xl flex items-center gap-3">
                            <ClockIcon className="h-8 w-8 text-indigo-500" />
                            <div>
                                <p className="text-sm text-gray-500">Processed At</p>
                                <p className="font-medium text-gray-900 text-sm">
                                    {reward ? new Date(reward.reward_date).toLocaleString() : 'Wait...'}
                                </p>
                            </div>
                        </div>
                    </div>

                    {confirmation?.execution_chain && (
                        <div className="space-y-2">
                            <h3 className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                                <ArrowPathIcon className="h-4 w-4" /> Execution Chain
                            </h3>
                            <div className="bg-slate-900 text-slate-50 p-4 rounded-xl font-mono text-xs overflow-x-auto shadow-inner">
                                {confirmation.execution_chain}
                            </div>
                            <p className="text-xs text-gray-400">Trace of the microservices call path.</p>
                        </div>
                    )}
                </CardContent>
                <CardFooter className="justify-center gap-4 bg-gray-50/50 p-6">
                    <Link to="/dining">
                        <Button variant="outline">Process User Dining</Button>
                    </Link>
                    <Link to="/">
                        <Button>Go to Dashboard</Button>
                    </Link>
                </CardFooter>
            </Card>
        </div>
    );
}
