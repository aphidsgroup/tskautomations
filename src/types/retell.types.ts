export interface RetellCallResponse {
    access_token: string;
    call_id: string;
    sample_rate?: number;
}

export type CallStatus = 'idle' | 'connecting' | 'active' | 'error';

export interface RetellError {
    message: string;
    code?: string;
}
