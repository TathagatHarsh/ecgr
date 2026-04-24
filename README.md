# Expert Network Platform

A comprehensive, production-ready Expert Network Platform built with Next.js, featuring three independent portals for clients, experts, and operations teams. Includes dual-layer phase configuration system for flexible feature toggles.

## Project Structure

```
expert-network-monorepo/
├── apps/
│   ├── client/              # Client Portal (app.expertnetwork.io)
│   ├── expert/              # Expert Portal (expert.expertnetwork.io)
│   └── ops/                 # Operations Dashboard (ops.expertnetwork.io)
├── packages/
│   ├── config/              # Phase configuration system
│   ├── types/               # Shared TypeScript types
│   ├── utils/               # Shared utilities and hooks
│   └── mock/                # Mock API layer with data generators
└── scripts/                 # Build and setup scripts
```

## Technology Stack

- **Framework**: Next.js 16 with React 19
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui
- **Data Fetching**: SWR + Mock API layer
- **Charts**: Recharts
- **Icons**: Lucide React

## Phase Configuration System

The application supports two complementary phase configuration approaches:

### 1. Environment Variable Configuration (Static)

Control the active phase at deployment time using the `NEXT_PUBLIC_ACTIVE_PHASES` environment variable.

```env
# .env.local
NEXT_PUBLIC_ACTIVE_PHASES=phase1,phase2
```

**Available Phases:**
- `phase1` - Core platform features (request submission, expert search, basic engagement)
- `phase2` - Advanced engagement tracking, payments, analytics
- `phase3` - AI matching, performance optimization, advanced features

### 2. Database Flag System (Dynamic)

Toggle features at runtime through the Ops Dashboard without redeployment.

**Location:** Ops Dashboard → Settings → Phase Configuration

**Features:**
- Enable/disable individual features within each phase
- Real-time updates across all portals
- Granular control over feature rollout
- QA testing and feature validation

## Getting Started

### Installation

```bash
# Install dependencies
pnpm install

# Create environment files for each app
cp apps/client/.env.example apps/client/.env.local
cp apps/expert/.env.example apps/expert/.env.local
cp apps/ops/.env.example apps/ops/.env.local
```

### Development

```bash
# Run all apps in parallel
pnpm dev

# Or run individual apps
pnpm client-dev
pnpm expert-dev
pnpm ops-dev
```

The apps will start at:
- Client: http://localhost:3000
- Expert: http://localhost:3001
- Ops: http://localhost:3002

### Build

```bash
# Build all apps
pnpm build

# Start production server
pnpm start
```

## Application Architecture

### Client Portal (`apps/client`)

The main client-facing application for submitting expert requests and managing engagements.

**Key Pages:**
- `/` - Dashboard with recent requests and activity
- `/requests` - Request management (create, view, edit)
- `/experts` - Expert search and filtering
- `/engagements` - Active and past engagement tracking
- `/settings` - Profile and account settings

**Key Components:**
- `RequestForm` - Create and submit expert requests
- `ExpertSearchFilter` - Advanced expert filtering and search
- `RequestCard` - Request display and management
- `ExpertCard` - Expert profile display
- `EngagementCard` - Engagement tracking

### Expert Portal (`apps/expert`)

Professional dashboard for experts to manage their availability and engagements.

**Key Pages:**
- `/` - Dashboard with stats and opportunities
- `/opportunities` - Browse and apply to requests
- `/engagements` - Track active work
- `/profile` - Profile management and settings
- `/settings` - Expertise and availability configuration

**Features:**
- Opportunity discovery and matching
- Engagement management
- Performance tracking
- Earnings dashboard

### Ops Dashboard (`apps/ops`)

Administrative interface for platform management and monitoring.

**Key Pages:**
- `/` - Main dashboard with KPIs
- `/requests` - Request management and analytics
- `/experts` - Expert account management
- `/engagements` - Engagement monitoring
- `/payments` - Payment processing and history
- `/analytics` - Platform analytics and reports
- `/settings` - Phase configuration and system settings

**Features:**
- Real-time KPI tracking
- Request and expert moderation
- Payment processing
- Phase flag management
- User behavior analytics

## Mock API System

The application uses a comprehensive mock API layer for development and testing.

### Mock Data Generation

```typescript
// apps/client/lib/mock-data.ts
import { generateRequests, generateExperts, generateEngagements } from '@repo/mock';

// Generate test data
const requests = generateRequests(10);
const experts = generateExperts(20);
const engagements = generateEngagements(5);
```

### API Endpoints

All API calls are routed through the mock service:

```typescript
import { getRequests, createRequest, getExperts, createEngagement } from '@repo/mock';

// Fetch requests
const requests = await getRequests();

// Create request
const newRequest = await createRequest({
  title: 'Need marketing strategy',
  description: '...',
  expertise: 'marketing',
  budget: 5000,
});

// Search experts
const experts = await getExperts({
  expertise: 'marketing',
  minRating: 4.0,
});
```

### Persistence

Mock data is persisted in localStorage with:
- Automatic state synchronization
- Data export/import capabilities
- Reset to defaults option

## Phase Configuration Usage

### Checking Phase Status

```typescript
import { usePhaseConfig } from '@repo/utils/hooks';

export function MyComponent() {
  const { isPhaseActive, getPhaseFeatures } = usePhaseConfig();

  // Check if phase 2 is active
  if (isPhaseActive('phase2')) {
    return <AdvancedFeature />;
  }

  // Get all features for a phase
  const phase2Features = getPhaseFeatures('phase2');
  
  return <DefaultFeature />;
}
```

### Setting Phase Flags (Ops Dashboard Only)

Access via Ops Dashboard Settings page:
1. Navigate to Settings → Phase Configuration
2. Toggle individual phases on/off
3. Enable/disable specific features within phases
4. Changes apply immediately to all connected clients

## Deployment

### Vercel Deployment

```bash
# Deploy all apps
vercel deploy

# Deploy individual app
cd apps/client && vercel deploy
```

### Environment Variables

Set in Vercel project settings:
```
NEXT_PUBLIC_ACTIVE_PHASES=phase1,phase2,phase3
NEXT_PUBLIC_API_URL=https://api.expertnetwork.io
NODE_ENV=production
```

## Data Models

### Request
```typescript
interface Request {
  id: string;
  title: string;
  description: string;
  expertise: string;
  budget?: number;
  deadline?: Date;
  status: 'open' | 'in_progress' | 'completed' | 'closed';
  createdAt: Date;
  updatedAt: Date;
}
```

### Expert
```typescript
interface Expert {
  id: string;
  name: string;
  email: string;
  title: string;
  expertise: string;
  bio?: string;
  hourlyRate: number;
  rating: number;
  reviewCount: number;
  yearsOfExperience: number;
  skills?: string[];
  avatar?: string;
  status: 'active' | 'inactive';
}
```

### Engagement
```typescript
interface Engagement {
  id: string;
  requestId: string;
  expertId: string;
  title: string;
  description?: string;
  status: 'active' | 'completed' | 'paused' | 'cancelled';
  startDate: Date;
  endDate: Date;
  budget: number;
  hourlyRate: number;
  totalHours?: number;
}
```

## Feature Roadmap

### Phase 1 (MVP)
- [x] Request submission and management
- [x] Expert search and discovery
- [x] Basic engagement tracking
- [x] User authentication (mock)
- [x] Dashboard and analytics

### Phase 2 (Advanced)
- [ ] Advanced matching algorithm
- [ ] Payment processing (Stripe)
- [ ] Real-time notifications
- [ ] Video integration
- [ ] Performance metrics

### Phase 3 (AI & Optimization)
- [ ] AI-powered expert matching
- [ ] Predictive analytics
- [ ] Automated workflows
- [ ] Advanced security features
- [ ] Mobile apps

## Testing

```bash
# Run tests
pnpm test

# Run with coverage
pnpm test:coverage

# E2E testing
pnpm test:e2e
```

## Performance

- Optimized bundle size with code splitting
- Image optimization with Next.js Image
- Database query optimization
- Caching strategies via SWR
- Production-ready error handling

## Security

- Environment variable protection
- Input validation and sanitization
- XSS prevention
- CSRF protection
- Secure headers configuration
- Data encryption for sensitive fields

## Contributing

1. Create a feature branch (`git checkout -b feature/amazing-feature`)
2. Commit changes (`git commit -m 'Add amazing feature'`)
3. Push to branch (`git push origin feature/amazing-feature`)
4. Open a Pull Request

## Support

For issues and questions:
1. Check existing GitHub issues
2. Create a detailed bug report
3. Include reproduction steps
4. Provide environment details

## License

Proprietary - All rights reserved

## Architecture Notes

### Monorepo Structure

This is a pnpm workspaces monorepo with:
- **apps/** - Independent Next.js applications
- **packages/** - Shared code and utilities
- **Workspace root** - Build and deploy orchestration

### Component Reusability

Shared components are in `packages/ui` and imported across all apps via path aliases.

### State Management

- Client-side: SWR for data fetching
- Mock persistence: localStorage
- Cross-app: Shared store via packages

### Type Safety

All packages are fully typed with TypeScript. Share types via `packages/types`.

---

**Built with precision and care for production deployment.**
# ecgr
