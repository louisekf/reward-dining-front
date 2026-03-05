import { useState, useEffect } from 'react';
import { getAccounts, addBeneficiary, getBeneficiaries } from '../api/accountService';
import type { Account, Beneficiary } from '../types';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Select } from '../components/ui/Select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '../components/ui/Card';

export default function BeneficiaryForm() {
    const [accounts, setAccounts] = useState<Account[]>([]);
    const [selectedAccount, setSelectedAccount] = useState<string>('');
    const [existingBeneficiaries, setExistingBeneficiaries] = useState<Beneficiary[]>([]);

    const [formData, setFormData] = useState({
        name: '',
        percentage: '',
    });

    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

    useEffect(() => {
        // Fetch accounts for dropdown
        getAccounts().then(setAccounts).catch(console.error);
    }, []);

    useEffect(() => {
        if (selectedAccount) {
            // Fetch existing beneficiaries to show user current status
            getBeneficiaries(selectedAccount).then(setExistingBeneficiaries).catch(console.error);
        } else {
            setExistingBeneficiaries([]);
        }
    }, [selectedAccount]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!selectedAccount) return;

        setLoading(true);
        setMessage(null);
        try {
            await addBeneficiary(selectedAccount, {
                name: formData.name,
                percentage: Number(formData.percentage)
            });
            setMessage({ type: 'success', text: 'Beneficiary added successfully!' });
            // Refresh list
            getBeneficiaries(selectedAccount).then(setExistingBeneficiaries);
            setFormData({ name: '', percentage: '' }); // Reset form
        } catch (err: any) {
            console.error(err);
            setMessage({ type: 'error', text: 'Failed to add beneficiary. ' + (err.response?.data?.message || '') });
        } finally {
            setLoading(false);
        }
    };

    const accountOptions = accounts.map(acc => ({
        value: acc.account_number, // Ensure we use the property that maps to ID or Number used in API
        label: `${acc.owner} (${acc.account_number})`
    }));

    const totalPercentage = existingBeneficiaries.reduce((sum, b) => sum + b.allocation_percentage, 0);

    return (
        <div className="grid md:grid-cols-2 gap-6 max-w-6xl mx-auto">
            <Card>
                <CardHeader>
                    <CardTitle>Add Beneficiary</CardTitle>
                    <CardDescription>Allocate benefits to account beneficiaries.</CardDescription>
                </CardHeader>
                <form onSubmit={handleSubmit}>
                    <CardContent className="space-y-4">
                        <Select
                            label="Select Account"
                            options={[{ value: '', label: 'Select an account...' }, ...accountOptions]}
                            value={selectedAccount}
                            onChange={(e) => setSelectedAccount(e.target.value)}
                            required
                        />

                        <Input
                            label="Beneficiary Name"
                            placeholder="Jane Doe"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            required
                            disabled={!selectedAccount}
                        />

                        <Input
                            label="Allocation Percentage (%)"
                            type="number"
                            min="0"
                            max="100" // Should technically be 100 - totalPercentage, but let's be loose
                            placeholder="50"
                            value={formData.percentage}
                            onChange={(e) => setFormData({ ...formData, percentage: e.target.value })}
                            required
                            disabled={!selectedAccount}
                        />
                        <p className="text-sm text-gray-500">
                            Current Total Allocation: <span className={totalPercentage === 100 ? 'text-green-600 font-bold' : 'text-amber-600 font-bold'}>{totalPercentage}%</span>
                        </p>
                    </CardContent>
                    <CardFooter className="flex flex-col items-start gap-4">
                        {message && (
                            <div className={`p-3 rounded-lg w-full text-sm ${message.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-600'}`}>
                                {message.text}
                            </div>
                        )}
                        <Button type="submit" disabled={loading || !selectedAccount} className="w-full">
                            {loading ? 'Adding...' : 'Add Beneficiary'}
                        </Button>
                    </CardFooter>
                </form>
            </Card>

            <Card className="bg-gray-50/50">
                <CardHeader>
                    <CardTitle>Current Beneficiaries</CardTitle>
                    <CardDescription>
                        {selectedAccount ? `Beneficiaries for account #${selectedAccount}` : 'Select an account to view beneficiaries.'}
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    {existingBeneficiaries.length === 0 ? (
                        <div className="text-center py-10 text-gray-400 italic">No beneficiaries found.</div>
                    ) : (
                        <ul className="space-y-3">
                            {existingBeneficiaries.map((b, idx) => (
                                <li key={idx} className="bg-white p-3 rounded-lg shadow-sm border border-gray-100 flex justify-between items-center">
                                    <span className="font-medium text-gray-900">{b.name}</span>
                                    <span className="bg-indigo-100 text-indigo-700 py-1 px-3 rounded-full text-sm font-bold">
                                        {b.allocation_percentage}%
                                    </span>
                                </li>
                            ))}
                        </ul>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
