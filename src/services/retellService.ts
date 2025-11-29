import type { RetellCallResponse } from '../types/retell.types';

const RETELL_API_URL = 'https://api.retellai.com/v2/create-web-call';

export const createWebCall = async (): Promise<RetellCallResponse> => {
    const agentId = import.meta.env.VITE_RETELL_AGENT_ID;
    const apiKey = import.meta.env.VITE_RETELL_API_KEY;

    if (!agentId || !apiKey) {
        throw new Error('Retell credentials not configured. Please check your environment variables.');
    }

    try {
        const response = await fetch(RETELL_API_URL, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${apiKey}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                agent_id: agentId,
            }),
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
