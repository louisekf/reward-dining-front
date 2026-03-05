import client from './client';
import type { Dining, Confirmation, RewardDTO } from '../types';

export const createReward = async (dining: Dining): Promise<Confirmation> => {
    const response = await client.post<Confirmation>('/reward-manager-service/reward-manager/rewards', dining);
    return response.data;
};

export const getReward = async (confirmationNumber: number): Promise<RewardDTO> => {
    const response = await client.get<RewardDTO>(`/reward-manager-service/reward-manager/rewards/${confirmationNumber}`);
    return response.data;
};
