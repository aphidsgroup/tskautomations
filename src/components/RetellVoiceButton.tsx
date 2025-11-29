import { useState, useEffect, useRef } from 'react';
import { Mic, MicOff, Phone } from 'lucide-react';
import { RetellWebClient } from 'retell-client-js-sdk';
import { createWebCall } from '../services/retellService';
import type { CallStatus } from '../types/retell.types';

export default function RetellVoiceButton() {
    const [callStatus, setCallStatus] = useState<CallStatus>('idle');
    const [errorMessage, setErrorMessage] = useState<string>('');
    const retellClient = useRef<RetellWebClient | null>(null);

    useEffect(() => {
        // Initialize Retell client
        retellClient.current = new RetellWebClient();

        // Set up event listeners
        retellClient.current.on('call_started', () => {
            console.log('Call started');
            setCallStatus('active');
        });

        retellClient.current.on('call_ended', () => {
            console.log('Call ended');
            setCallStatus('idle');
        });

        retellClient.current.on('error', (error) => {
            console.error('Retell error:', error);
            setErrorMessage(error.message || 'An error occurred');
            setCallStatus('error');
            setTimeout(() => {
                setCallStatus('idle');
                setErrorMessage('');
            }, 3000);
        });

        return () => {
            // Cleanup on unmount
            if (retellClient.current) {
                retellClient.current.stopCall();
            }
        };
    }, []);

    const handleCallToggle = async () => {
        if (!retellClient.current) return;

        try {
            if (callStatus === 'active') {
                // End the call
                retellClient.current.stopCall();
                setCallStatus('idle');
            } else if (callStatus === 'idle') {
                // Start the call
                setCallStatus('connecting');
                setErrorMessage('');

                // Get access token from Retell API
                const callResponse = await createWebCall();

                // Start the call with the access token
                await retellClient.current.startCall({
                    accessToken: callResponse.access_token,
                    sampleRate: callResponse.sample_rate || 24000,
                    captureDeviceId: undefined, // Use default microphone
                });
            }
        } catch (error) {
            console.error('Error toggling call:', error);
            setErrorMessage(
                error instanceof Error ? error.message : 'Failed to start call'
            );
            setCallStatus('error');
            setTimeout(() => {
                setCallStatus('idle');
                setErrorMessage('');
            }, 3000);
        }
    };

    const getButtonColor = () => {
        switch (callStatus) {
            case 'connecting':
                return 'from-yellow-500 to-orange-500';
            case 'active':
                return 'from-green-500 to-emerald-500';
            case 'error':
                return 'from-red-500 to-rose-500';
            default:
                return 'from-blue-500 to-indigo-500';
        }
    };

    const getIcon = () => {
        switch (callStatus) {
            case 'active':
                return <Phone className="w-5 h-5 sm:w-6 sm:h-6" />;
            case 'error':
                return <MicOff className="w-5 h-5 sm:w-6 sm:h-6" />;
            default:
                return <Mic className="w-5 h-5 sm:w-6 sm:h-6" />;
        }
    };

    const getTooltipText = () => {
        switch (callStatus) {
            case 'connecting':
                return 'Connecting...';
            case 'active':
                return 'End Call';
            case 'error':
                return errorMessage || 'Error';
            default:
                return 'Talk to AI Assistant';
        }
    };

    return (
        <button
            onClick={handleCallToggle}
            disabled={callStatus === 'connecting'}
            className={`w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-linear-to-r ${getButtonColor()} text-white flex items-center justify-center shadow-xl hover:shadow-2xl hover:scale-110 transition-all duration-300 group relative ${callStatus === 'connecting' ? 'opacity-75 cursor-wait' : ''
                } ${callStatus === 'active' ? 'animate-pulse' : ''}`}
            aria-label={getTooltipText()}
        >
            {getIcon()}
            <span className="absolute right-full mr-2 sm:mr-3 bg-gray-900 text-white px-2 py-1 sm:px-3 sm:py-2 rounded-lg text-xs sm:text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-lg">
                {getTooltipText()}
            </span>

            {/* Pulsing ring for active call */}
            {callStatus === 'active' && (
                <span className="absolute inset-0 rounded-full bg-green-400 animate-ping opacity-75"></span>
            )}
        </button>
    );
}
