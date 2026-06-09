# SafeVision AI - Industrial Safety Monitoring System

A comprehensive industrial safety monitoring system built with Next.js 16, React, and Tailwind CSS. Real-time PPE violation detection, worker safety monitoring, and compliance tracking.

## 🚀 Features

### Core Functionality
- **Real-time Monitoring**: Live camera feed analysis and PPE violation detection
- **Worker Management**: Track worker compliance and safety status
- **Violation Tracking**: Automatic detection and logging of safety violations
- **Alert System**: Real-time notifications for critical safety events
- **Compliance Dashboard**: Overview of safety compliance metrics and trends
- **Report Generation**: Detailed safety reports and analytics

### Technical Features
- **WebSocket Integration**: Real-time data updates and notifications
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Dark Mode**: Professional dark theme optimized for monitoring environments
- **Database Integration**: Prisma ORM with SQLite for data persistence
- **API Routes**: RESTful API endpoints for data management
- **Mock WebSocket**: Development-ready simulation for real-time features

## 🛠️ Tech Stack

- **Frontend**: Next.js 16, React 19, TypeScript
- **Styling**: Tailwind CSS 4, shadcn/ui components
- **Database**: Prisma ORM, SQLite
- **Real-time**: WebSocket (Socket.IO client), Mock WebSocket
- **State Management**: Zustand, TanStack Query
- **Authentication**: NextAuth.js v4
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **Forms**: React Hook Form, Zod validation

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd safevision-ai-complete
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   Edit `.env.local` with your configuration:
   ```
   DATABASE_URL="file:./dev.db"
   NODE_ENV="development"
   ```

4. **Initialize database**
   ```bash
   npx prisma db push
   ```

5. **Run development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to `http://localhost:3000`

## 🚀 Deployment

### Vercel Hobby Plan Compatible

This project is optimized for Vercel Hobby Plan with the following constraints:
- **Function Duration**: 10 seconds max (reduced from 30)
- **No Multi-Region**: Single region deployment
- **Standard Build**: No standalone output required

1. **Push your code to GitHub**
2. **Connect to Vercel**
   - Go to [Vercel Dashboard](https://vercel.com)
   - Import your repository
   - Configure environment variables:
     ```
     DATABASE_URL="file:./dev.db"
     NODE_ENV="production"
     ```
3. **Deploy automatically**
   - Vercel will automatically detect Next.js and deploy

### Manual Deployment

1. **Build the application**
   ```bash
   npm run build
   ```

2. **Start production server**
   ```bash
   npm start
   ```

## 📁 Project Structure

```
safevision-ai-complete/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── api/               # API routes
│   │   ├── globals.css        # Global styles
│   │   ├── layout.tsx         # Root layout
│   │   └── page.tsx           # Dashboard page
│   ├── components/            # React components
│   │   ├── ui/               # shadcn/ui components
│   │   └── layout.tsx        # Layout component
│   ├── hooks/                # Custom React hooks
│   │   ├── use-mock-websocket.ts
│   │   └── use-mobile.ts
│   └── lib/                  # Utility functions
│       ├── db.ts             # Database client
│       └── utils.ts          # Utility functions
├── public/                   # Static assets
├── prisma/                   # Database schema
│   └── schema.prisma
├── components.json           # shadcn/ui configuration
├── tailwind.config.ts        # Tailwind CSS configuration
├── tsconfig.json            # TypeScript configuration
├── next.config.ts           # Next.js configuration
├── package.json             # Project dependencies
├── vercel.json              # Vercel deployment configuration
└── README.md                # This file
```

## 🔧 Configuration

### Environment Variables

Create `.env.local` file:

```env
DATABASE_URL="file:./dev.db"
NODE_ENV="development"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key"
```

### Database Schema

The system uses Prisma with SQLite. The main entities include:
- `Worker`: Worker information and compliance status
- `Violation`: Logged safety violations
- `Camera`: Camera monitoring points
- `Alert`: System notifications
- `ComplianceReport`: Generated compliance reports

## 📊 API Endpoints

- `GET /api/dashboard` - Dashboard statistics and overview
- `GET /api/violations` - Recent violations data
- `GET /api/alerts` - Active alerts and notifications
- `GET /api/workers` - Worker management data
- `GET /api/reports` - Compliance reports
- `GET /api/monitoring` - Real-time monitoring data

## 🎨 UI Components

The project uses shadcn/ui component library with:
- Dark theme optimized for monitoring environments
- Responsive design for all screen sizes
- Custom color scheme for safety alerts
- Professional typography and spacing

## 🔍 Real-time Features

- **Mock WebSocket**: Provides simulated real-time data for development
- **Live Updates**: Real-time violation notifications
- **Status Indicators**: Live connection status display
- **Event Feed**: Real-time event monitoring

## 📱 Mobile Responsive

- Mobile-first design approach
- Touch-friendly interface
- Optimized for various screen sizes
- Responsive grid layouts

## 🛡️ Security Features

- Input validation with Zod
- Type-safe API routes
- Secure environment variable handling
- XSS protection with React's built-in security

## 🚨 Development Notes

- **WebSocket**: Uses mock WebSocket for development (use-mock-websocket.ts)
- **Database**: SQLite for development, easily switchable to PostgreSQL/MySQL
- **Styling**: Custom CSS classes for safety monitoring theme
- **Icons**: Lucide React for consistent iconography

## 📈 Monitoring

- Real-time compliance tracking
- Violation detection and alerts
- Worker safety status monitoring
- Camera system health monitoring
- Performance metrics tracking

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Check the documentation
- Review the API endpoints

---

**SafeVision AI** - Protecting workers, one detection at a time.