import axios from 'axios';

const API_Base_URL = 'http://localhost:8765'; // Gateway URL

export const client = axios.create({
    baseURL: API_Base_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

export default client;
