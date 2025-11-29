# TSK Automations

Modern automation solutions website built with React, TypeScript, and Vite.

## Features

- 🏠 Home Automation Solutions
- 🔒 Cybersecurity Services
- 🤖 AI Voice Agent Integration (Retell AI)
- 📱 Fully Responsive Design
- ⚡ Fast Performance with Vite

## Tech Stack

- **Frontend**: React 18 + TypeScript + Vite
- **Styling**: TailwindCSS 4
- **Backend**: Express.js (for API proxy)
- **Voice AI**: Retell AI Integration
- **Deployment**: Vercel

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install
```

### Development

```bash
# Run frontend only
npm run dev

# Run backend only
npm run dev:server

# Run both frontend and backend
npm run dev:all
```

The application will be available at:
- Frontend: http://localhost:5173
- Backend: http://localhost:3001

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Environment Variables

### Frontend (.env)
```env
VITE_RETELL_AGENT_ID=your_agent_id
VITE_BACKEND_URL=http://localhost:3001
```

### Backend (server/.env)
```env
RETELL_AGENT_ID=your_agent_id
RETELL_API_KEY=your_api_key
PORT=3001
```

## Deployment

### Vercel (Frontend)

1. Push code to GitHub
2. Import project in Vercel
3. Set environment variables in Vercel dashboard
4. Deploy

### Backend Deployment

The backend server (Express.js) needs to be deployed separately:
- Heroku
- Railway
- DigitalOcean
- AWS

Update `VITE_BACKEND_URL` to point to your deployed backend.

## Project Structure

```
tskautomations/
├── src/
│   ├── components/     # React components
│   ├── pages/          # Page components
│   ├── services/       # API services
│   ├── types/          # TypeScript types
│   └── ...
├── server/             # Express backend
│   ├── server.js       # Backend server
│   └── .env            # Backend env vars
├── public/             # Static assets
└── ...
```

## License

All rights reserved © TSK Automations

## Contact

For inquiries, visit [TSK Automations](https://tskautomations.com)
