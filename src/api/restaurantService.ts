import client from './client';
import type { Restaurant } from '../types';

// Gateway route: /benefit-restaurant/** -> benefit-restaurant-service
// Controller: @RequestMapping("/benefit-restaurant/merchants")
const BASE = '/benefit-restaurant/merchants';

export const createRestaurant = async (restaurant: {
    number: number;
    name: string;
    percentage: number;
    availability: string;
}): Promise<any> => {
    // @PostMapping("/") on controller -> /benefit-restaurant/merchants/
    const response = await client.post(`${BASE}/`, restaurant);
    return response.data;
};

export const getRestaurants = async (): Promise<Restaurant[]> => {
    // @GetMapping("/") -> /benefit-restaurant/merchants/
    const response = await client.get<Restaurant[]>(`${BASE}/`);
    return response.data;
};

export const getRestaurant = async (merchantNumber: number): Promise<Restaurant> => {
    // @GetMapping("/{merchant_number}") -> /benefit-restaurant/merchants/{n}
    const response = await client.get<Restaurant>(`${BASE}/${merchantNumber}`);
    return response.data;
};

export const updateRestaurantAvailability = async (
    merchantNumber: number,
    availability: string
): Promise<any> => {
    // @PutMapping("/{merchant_number}/{availability}")
    const response = await client.put(`${BASE}/${merchantNumber}/${availability}`);
    return response.data;
};