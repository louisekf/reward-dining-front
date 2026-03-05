import { useState } from 'react';
import { createRestaurant } from '../api/restaurantService';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Select } from '../components/ui/Select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '../components/ui/Card';
import { useNavigate } from 'react-router-dom';

export default function RestaurantForm() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        number: '',
        name: '',
        percentage: '',
        availability: 'ALWAYS',
    });
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setMessage(null);
        try {
            // Backend @RequestBody Restaurant entity expects:
            // { number, name, percentage, availability }
            // (No @JsonProperty on Restaurant.java entity fields)
            await createRestaurant({
                number: Number(formData.number),
                name: formData.name,
                percentage: Number(formData.percentage),
                availability: formData.availability,
            });
            setMessage({ type: 'success', text: 'Restaurant created successfully!' });
            setTimeout(() => navigate('/restaurants'), 1500);
        } catch (err: any) {
            setMessage({
                type: 'error',
                text: 'Failed to create restaurant. ' + (err.response?.data?.message || err.message || ''),
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto">
            <Card>
                <CardHeader>
                    <CardTitle>Onboard New Restaurant</CardTitle>
                    <CardDescription>Add a restaurant partner to the rewards network.</CardDescription>
                </CardHeader>
                <form onSubmit={handleSubmit}>
                    <CardContent className="space-y-4">
                        <Input
                            label="Merchant Number"
                            type="number"
                            placeholder="e.g. 1234567890"
                            value={formData.number}
                            onChange={(e) => setFormData({ ...formData, number: e.target.value })}
                            required
                        />
                        <Input
                            label="Restaurant Name"
                            placeholder="e.g. Tasty Burger"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            required
                        />
                        <Input
                            label="Benefit Percentage (%)"
                            type="number"
                            step="0.01"
                            min="0"
                            max="100"
                            placeholder="e.g. 10.0"
                            value={formData.percentage}
                            onChange={(e) => setFormData({ ...formData, percentage: e.target.value })}
                            required
                        />
                        <Select
                            label="Availability Policy"
                            options={[
                                { value: 'ALWAYS', label: 'Always Available' },
                                { value: 'NEVER', label: 'Never Available' },
                            ]}
                            value={formData.availability}
                            onChange={(e) => setFormData({ ...formData, availability: e.target.value })}
                        />
                    </CardContent>
                    <CardFooter className="flex flex-col items-start gap-4">
                        {message && (
                            <div className={`p-3 rounded-lg w-full text-sm ${message.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-600'}`}>
                                {message.text}
                            </div>
                        )}
                        <Button type="submit" disabled={loading} className="w-full">
                            {loading ? 'Creating...' : 'Create Restaurant'}
                        </Button>
                    </CardFooter>
                </form>
            </Card>
        </div>
    );
}