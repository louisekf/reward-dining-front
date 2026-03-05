import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createReward } from '../api/rewardService';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '../components/ui/Card';

export default function DiningForm() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        credit_card_number: '',
        merchant_number: '',
        dining_amount: '',
        dining_date: new Date().toISOString().split('T')[0] + 'T12:00:00Z', // Default to now-ish format
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        try {
            const confirmation = await createReward({
                credit_card_number: formData.credit_card_number,
                merchant_number: Number(formData.merchant_number),
                dining_amount: Number(formData.dining_amount),
                dining_date: formData.dining_date.endsWith('Z') ? formData.dining_date : formData.dining_date + ':00Z',
            });
            // Redirect to confirmation page
            navigate(`/rewards/${confirmation.reward_confirmation_number}`, { state: { confirmation } });
        } catch (err: any) {
            console.error(err);
            setError(err.response?.data?.message || 'Failed to process dining reward. Ensure backend is running.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto">
            <Card>
                <CardHeader>
                    <CardTitle>Submit Dining</CardTitle>
                    <CardDescription>Enter dining details to calculate rewards.</CardDescription>
                </CardHeader>
                <form onSubmit={handleSubmit}>
                    <CardContent className="space-y-4">
                        <Input
                            label="Credit Card Number"
                            placeholder="1234123412341234"
                            value={formData.credit_card_number}
                            onChange={(e) => setFormData({ ...formData, credit_card_number: e.target.value })}
                            required
                        />
                        <Input
                            label="Merchant Number"
                            type="number"
                            placeholder="1234567890"
                            value={formData.merchant_number}
                            onChange={(e) => setFormData({ ...formData, merchant_number: e.target.value })}
                            required
                        />
                        <Input
                            label="Dining Amount ($)"
                            type="number"
                            step="0.01"
                            placeholder="100.00"
                            value={formData.dining_amount}
                            onChange={(e) => setFormData({ ...formData, dining_amount: e.target.value })}
                            required
                        />
                        <Input
                            label="Dining Date (ISO)"
                            type="text"
                            placeholder="2023-01-01T12:00:00Z"
                            value={formData.dining_date}
                            onChange={(e) => setFormData({ ...formData, dining_date: e.target.value })}
                            required
                        />
                    </CardContent>
                    <CardFooter className="flex flex-col items-start gap-4">
                        {error && <div className="text-red-600 bg-red-50 p-3 rounded-lg w-full text-sm">{error}</div>}
                        <Button type="submit" disabled={loading} className="w-full md:w-auto">
                            {loading ? 'Processing...' : 'Calculate Reward'}
                        </Button>
                    </CardFooter>
                </form>
            </Card>
        </div>
    );
}
