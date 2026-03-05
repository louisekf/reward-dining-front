import { useState } from 'react';
import { createAccount } from '../api/accountService';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '../components/ui/Card';
import { useNavigate } from 'react-router-dom';

export default function AccountForm() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: '',
        anumber: '',
        ccnumber: '',
    });
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setMessage(null);
        try {
            await createAccount(formData);
            setMessage({ type: 'success', text: 'Account created successfully!' });
            setTimeout(() => navigate('/beneficiaries'), 1500); // Redirect to add beneficiaries
        } catch (err: any) {
            console.error(err);
            setMessage({ type: 'error', text: 'Failed to create account. ' + (err.response?.data?.message || '') });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto">
            <Card>
                <CardHeader>
                    <CardTitle>Create New Account</CardTitle>
                    <CardDescription>Register a customer with a credit card.</CardDescription>
                </CardHeader>
                <form onSubmit={handleSubmit}>
                    <CardContent className="space-y-4">
                        <Input
                            label="Account Owner Name"
                            placeholder="John Doe"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            required
                        />
                        <Input
                            label="Account Number"
                            placeholder="123456789"
                            value={formData.anumber}
                            onChange={(e) => setFormData({ ...formData, anumber: e.target.value })}
                            required
                        />
                        <Input
                            label="Credit Card Number"
                            placeholder="1234123412341234"
                            value={formData.ccnumber}
                            onChange={(e) => setFormData({ ...formData, ccnumber: e.target.value })}
                            required
                            minLength={16}
                            maxLength={16}
                        />
                    </CardContent>
                    <CardFooter className="flex flex-col items-start gap-4">
                        {message && (
                            <div className={`p-3 rounded-lg w-full text-sm ${message.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-600'}`}>
                                {message.text}
                            </div>
                        )}
                        <Button type="submit" disabled={loading} className="w-full">
                            {loading ? 'Creating...' : 'Create Account'}
                        </Button>
                    </CardFooter>
                </form>
            </Card>
        </div>
    );
}
