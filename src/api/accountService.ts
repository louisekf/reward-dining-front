import client from './client';
import type { Account, Beneficiary } from '../types';

// Account Contribution Service URL: /account-contribution-service/account-contribution

export const createAccount = async (data: { name: string; anumber: string; ccnumber: string }): Promise<any> => {
    const response = await client.post('/account-contribution-service/account-contribution/accounts', data);
    return response.data;
};

export const getAccounts = async (): Promise<Account[]> => {
    const response = await client.get<Account[]>('/account-contribution-service/account-contribution/accounts');
    return response.data;
};

export const addBeneficiary = async (accountNumber: string, data: { name: string; percentage: number }): Promise<any> => {
    const response = await client.post(`/account-contribution-service/account-contribution/accounts/${accountNumber}/beneficiaries`, data);
    return response.data;
};

export const getAccount = async (accountNumber: string): Promise<Account> => {
    const response = await client.get<Account>(`/account-contribution-service/account-contribution/accounts/${accountNumber}`);
    return response.data;
};

export const getBeneficiaries = async (accountNumber: string): Promise<Beneficiary[]> => {
    const response = await client.get<Beneficiary[]>(`/account-contribution-service/account-contribution/accounts/${accountNumber}/beneficiaries`);
    return response.data;
};
