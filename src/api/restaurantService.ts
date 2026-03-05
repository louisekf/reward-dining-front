import client from './client';
import type { Restaurant } from '../types';

// Benefit Restaurant Service: /benefit-restaurant-service/benefit-restaurant/merchants

export const createRestaurant = async (restaurant: Restaurant): Promise<any> => {
    // Post mapping is "/" in controller, but Gateway maps /benefit-restaurant-service/benefit-restaurant/merchants to service?
    // Controller: @RequestMapping("/benefit-restaurant/merchants")
    // Gateway route:
    // - id: benefit-restaurant-service
    //   uri: lb://benefit-restaurant-service
    //   predicates:
    //   - Path=/benefit-restaurant-service/**
    //   filters:
    //   - RewritePath=/benefit-restaurant-service/(?<path>.*), /$\{path}
    //
    // So /benefit-restaurant-service/benefit-restaurant/merchants
    // rewrites to /benefit-restaurant/merchants on the service.
    // The controller is mapped to "/benefit-restaurant/merchants".
    // AND @PostMapping("/") inside that controller.
    // So the full path on service is /benefit-restaurant/merchants/
    // So full Gateway URL is /benefit-restaurant-service/benefit-restaurant/merchants/

    const response = await client.post('/benefit-restaurant-service/benefit-restaurant/merchants/', restaurant);
    return response.data;
};

export const getRestaurants = async (): Promise<Restaurant[]> => {
    const response = await client.get<Restaurant[]>('/benefit-restaurant-service/benefit-restaurant/merchants/');
    return response.data;
};
