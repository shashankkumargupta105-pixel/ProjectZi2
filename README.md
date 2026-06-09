# SafeVision AI - Industrial Safety Monitoring System

A comprehensive industrial worker safety monitoring system built with Next.js 16, TypeScript, and Tailwind CSS.

## Features

- **Real-time Monitoring**: Live dashboard with violation detection and alerts
- **Worker Management**: Track worker status, zones, and compliance
- **Reports & Analytics**: Detailed compliance reports and violation trends
- **System Settings**: Configure notifications, cameras, and integrations
- **Responsive Design**: Works seamlessly on desktop and mobile devices

## Tech Stack

- **Framework**: Next.js 16 with App Router
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 4 with shadcn/ui components
- **Database**: Prisma ORM with SQLite
- **Real-time**: WebSocket with Socket.IO
- **State Management**: Zustand and TanStack Query

## Getting Started

### Prerequisites

- Node.js 18+ or Bun
- Prisma CLI

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd safevision-ai
```

2. Install dependencies:
```bash
bun install
```

3. Set up the database:
```bash
bun run db:push
```

4. Start the development server:
```bash
bun run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## Deployment

### Vercel Deployment

1. Push your code to a Git repository (GitHub, GitLab, etc.)
2. Connect your repository to Vercel
3. Configure the following environment variables:
   - `NODE_ENV`: `production`
   - `DATABASE_URL`: Your database connection string
4. Deploy!

### Manual Build

```bash
# Build the application
bun run build

# Start the production server
bun run start
```

## Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── api/               # API routes
│   ├── dashboard/         # Dashboard pages
│   ├── reports/          # Reports and analytics
│   ├── workers/          # Worker management
│   └── settings/         # System settings
├── components/           # React components
│   ├── ui/              # shadcn/ui components
│   └── layout/          # Layout components
├── hooks/               # Custom React hooks
├── lib/                 # Utility functions
└── styles/              # Global styles
```

## WebSocket Service

The application includes a WebSocket service for real-time updates:

- **Location**: `mini-services/websocket-service/`
- **Port**: 3003
- **Features**: Real-time violation alerts, status updates, and compliance monitoring

### Starting WebSocket Service

```bash
cd mini-services/websocket-service
bun install
bun run dev
```

## Environment Variables

Create a `.env.local` file with the following variables:

```env
DATABASE_URL="file:./db/custom.db"
NODE_ENV="development"
```

## Database Schema

The application uses Prisma with SQLite. The main models include:

- `User`: System users and administrators
- `Worker`: Industrial workers and their profiles
- `Violation`: Safety violations detected by the system
- `Alert`: System alerts and notifications
- `Camera`: CCTV cameras and their status
- `Zone`: Work zones and areas

## API Routes

- `/api/dashboard` - Dashboard data and statistics
- `/api/reports` - Reports and analytics
- `/api/workers` - Worker management
- `/api/violations` - Violation tracking
- `/api/alerts` - Alert management
- `/api/monitoring` - Real-time monitoring

## Real-time Features

- **Live Violation Feed**: Real-time violation detection and alerts
- **Status Updates**: Worker status and compliance monitoring
- **Camera Monitoring**: Real-time camera status updates
- **Alert Notifications**: Immediate notification of safety issues

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support and questions, please open an issue in the repository.