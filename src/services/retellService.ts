import type { RetellCallResponse } from '../types/retell.types';

// Use backend endpoint instead of calling Retell API directly
const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:3001';
const API_ENDPOINT = `${BACKEND_URL}/api/retell/create-call`;

export const createWebCall = async (): Promise<RetellCallResponse> => {
    try {
        const response = await fetch(API_ENDPOINT, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
        });

        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            throw new Error(
                errorData.message || `Failed to create web call: ${response.statusText}`
            );
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error creating Retell web call:', error);
        throw error;
    }
};
