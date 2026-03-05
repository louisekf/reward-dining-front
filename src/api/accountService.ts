import client from './client';
import type { Account, Beneficiary } from '../types';

// Gateway route: /account-contribution/** -> account-contribution-service
const BASE = '/account-contribution';

export const createAccount = async (data: {
    name: string;
    anumber: string;
    ccnumber: string;
}): Promise<any> => {
    const response = await client.post(`${BASE}/accounts`, data);
    return response.data;
};

export const getAccounts = async (): Promise<Account[]> => {
    const response = await client.get<Account[]>(`${BASE}/accounts`);
    return response.data;
};

export const getAccount = async (accountNumber: string): Promise<Account> => {
    const response = await client.get<Account>(`${BASE}/accounts/${accountNumber}`);
    return response.data;
};

export const addBeneficiary = async (
    accountNumber: string,
    data: { name: string; allocation_percentage: number }
): Promise<any> => {
    // Backend AccountContributionRequest uses @JsonProperty("allocation_percentage")
    const response = await client.post(
        `${BASE}/accounts/${accountNumber}/beneficiaries`,
        data
    );
    return response.data;
};

export const getBeneficiaries = async (accountNumber: string): Promise<Beneficiary[]> => {
    const response = await client.get<Beneficiary[]>(
        `${BASE}/accounts/${accountNumber}/beneficiaries`
    );
    return response.data;
};