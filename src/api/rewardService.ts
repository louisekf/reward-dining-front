import client from './client';
import type { Dining, Confirmation, RewardDTO } from '../types';

// Gateway route: /reward-manager/** -> reward-manager-service
// Controller: @RequestMapping("reward-manager/rewards")
const BASE = '/reward-manager/rewards';

export const createReward = async (dining: Dining): Promise<Confirmation> => {
    const response = await client.post<Confirmation>(`${BASE}`, dining);
    return response.data;
};

export const getReward = async (confirmationNumber: number): Promise<RewardDTO> => {
    const response = await client.get<RewardDTO>(`${BASE}/${confirmationNumber}`);
    return response.data;
};