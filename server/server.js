const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

// Load environment variables from server/.env
dotenv.config({ path: __dirname + '/.env' });

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors({
    origin: 'http://localhost:5173', // Vite dev server
    credentials: true
}));
app.use(express.json());

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', message: 'Backend server is running' });
});

// Retell create web call endpoint
app.post('/api/retell/create-call', async (req, res) => {
    try {
        const agentId = process.env.RETELL_AGENT_ID;
        const apiKey = process.env.RETELL_API_KEY;

        if (!agentId || !apiKey) {
            return res.status(500).json({
                error: 'Server configuration error',
                message: 'Retell credentials not configured on server'
            });
        }

        // Call Retell API
        const response = await fetch('https://api.retellai.com/v2/create-web-call', {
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
            console.error('Retell API error:', errorData);
            return res.status(response.status).json({
                error: 'Retell API error',
                message: errorData.message || `Failed to create web call: ${response.statusText}`
            });
        }

        const data = await response.json();
        res.json(data);
    } catch (error) {
        console.error('Error creating Retell web call:', error);
        res.status(500).json({
            error: 'Internal server error',
            message: error.message || 'Failed to create web call'
        });
    }
});

// Start server
app.listen(PORT, () => {
    console.log(`\n🚀 Backend server running on http://localhost:${PORT}`);
    console.log(`📡 Retell API endpoint: http://localhost:${PORT}/api/retell/create-call\n`);
});
