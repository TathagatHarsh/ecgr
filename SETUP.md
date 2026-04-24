# Expert Network Platform - Setup & Configuration Guide

Complete guide to setting up, configuring, and deploying the Expert Network Platform.

## Quick Start

### 1. Install Dependencies

```bash
cd /vercel/share/v0-project
pnpm install
```

### 2. Run Development Servers

```bash
# Run all three apps in parallel
pnpm dev

# Or run individually
pnpm client-dev    # Client Portal (port 3000)
pnpm expert-dev    # Expert Portal (port 3001)
pnpm ops-dev       # Ops Dashboard (port 3002)
```

### 3. Access Applications

- **Client Portal**: http://localhost:3000
- **Expert Portal**: http://localhost:3001
- **Ops Dashboard**: http://localhost:3002

## Phase Configuration

### Understanding Phases

The Expert Network Platform has 3 development phases:

#### Phase 1: Core Platform (MVP)
- Request submission and management
- Expert discovery and search
- Basic engagement tracking
- User authentication
- Dashboard analytics
- **Status**: Fully implemented

#### Phase 2: Advanced Features
- Payment processing (Stripe integration)
- Advanced engagement metrics
- Real-time notifications
- Video consultation support
- Analytics dashboard
- **Status**: Framework in place, ready for backend integration

#### Phase 3: AI & Optimization
- AI-powered expert matching
- Predictive engagement analytics
- Automated workflow optimization
- Advanced security features
- Mobile applications
- **Status**: Architecture designed

### Environment Variable Configuration

#### For Development

Create `.env.local` in each app directory:

```bash
# apps/client/.env.local
NEXT_PUBLIC_ACTIVE_PHASES=phase1,phase2,phase3

# apps/expert/.env.local
NEXT_PUBLIC_ACTIVE_PHASES=phase1,phase2,phase3

# apps/ops/.env.local
NEXT_PUBLIC_ACTIVE_PHASES=phase1,phase2,phase3
```

#### For Production

Set in your deployment platform (Vercel):

```
NEXT_PUBLIC_ACTIVE_PHASES=phase1,phase2,phase3
```

### Dynamic Phase Configuration (Ops Dashboard)

1. Open Ops Dashboard: http://localhost:3002/settings
2. Navigate to **Phase Configuration** section
3. Toggle phases and features on/off
4. Changes apply immediately across all portals

**Note**: This requires the backend database integration for persistence.

## Project Structure

```
expert-network-monorepo/
│
├── apps/
│   ├── client/                    # Client Portal
│   │   ├── app/
│   │   │   ├── page.tsx          # Dashboard
│   │   │   ├── requests/         # Request management
│   │   │   ├── experts/          # Expert search
│   │   │   ├── engagements/      # Engagement tracking
│   │   │   └── settings/         # User settings
│   │   ├── components/
│   │   │   ├── forms/            # Request & search forms
│   │   │   ├── cards/            # Request, Expert, Engagement cards
│   │   │   └── layout/           # Header, Sidebar, Page wrapper
│   │   └── lib/                  # Utilities and hooks
│   │
│   ├── expert/                    # Expert Portal
│   │   ├── app/
│   │   │   ├── page.tsx          # Dashboard
│   │   │   ├── opportunities/    # Opportunity board
│   │   │   ├── engagements/      # Active work
│   │   │   ├── profile/          # Profile management
│   │   │   └── settings/         # Expert settings
│   │   └── components/           # Similar structure to client
│   │
│   └── ops/                       # Operations Dashboard
│       ├── app/
│       │   ├── page.tsx          # Main dashboard
│       │   ├── requests/         # Request management
│       │   ├── experts/          # Expert management
│       │   ├── engagements/      # Engagement monitoring
│       │   ├── payments/         # Payment processing
│       │   ├── analytics/        # Platform analytics
│       │   └── settings/         # Phase configuration
│       └── components/           # Dashboard components
│
├── packages/
│   ├── config/
│   │   └── index.ts             # Phase configuration logic
│   │
│   ├── types/
│   │   └── index.ts             # Shared TypeScript types
│   │
│   ├── utils/
│   │   ├── index.ts             # Utility functions
│   │   ├── hooks.ts             # Custom React hooks
│   │   └── cn.ts                # Class name utils
│   │
│   └── mock/
│       ├── api.ts               # Mock API implementation
│       └── data.ts              # Mock data generators
│
├── scripts/
│   └── generate-components.mjs  # Component generation script
│
├── pnpm-workspace.yaml          # Workspace configuration
├── package.json                 # Root package config
├── README.md                    # Main documentation
└── SETUP.md                     # This file
```

## Database Integration (When Ready)

When integrating with SpringBoot backend:

### 1. Create API Proxy Routes

```typescript
// apps/client/app/api/requests/route.ts
import { RequestService } from '@/services/request-service';

export async function GET() {
  const requests = await RequestService.getRequests();
  return Response.json(requests);
}
```

### 2. Replace Mock API Calls

```typescript
// Before (mock)
import { getRequests } from '@repo/mock';

// After (real API)
import { RequestService } from '@/services/request-service';
```

### 3. Add Authentication

```typescript
// Add middleware for JWT validation
import { validateToken } from '@/lib/auth';

export async function withAuth(handler) {
  return async (req, res) => {
    const token = req.headers.authorization?.split(' ')[1];
    if (!validateToken(token)) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 });
    }
    return handler(req, res);
  };
}
```

## Component Development

### Creating New Components

1. **UI Components**: `apps/{app}/components/ui/`
2. **Feature Components**: `apps/{app}/components/{feature}/`
3. **Shared Components**: `packages/ui/`

### Component Template

```typescript
'use client';

import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

interface MyComponentProps {
  title: string;
  onAction?: () => void;
}

export function MyComponent({ title, onAction }: MyComponentProps) {
  return (
    <Card className="p-6">
      <h2 className="text-2xl font-bold">{title}</h2>
      <Button onClick={onAction}>Action</Button>
    </Card>
  );
}
```

## Data Flow

### Request Lifecycle

```
1. Client submits request via RequestForm
   ↓
2. Mock API stores in localStorage (dev)
   ↓
3. Request appears in Requests page
   ↓
4. Expert discovers via Opportunities
   ↓
5. Engagement created
   ↓
6. Tracked in Engagements page
   ↓
7. Completion updates status
```

### Mock API Persistence

Data is persisted in `localStorage` with keys:
- `expert_network_requests`
- `expert_network_experts`
- `expert_network_engagements`
- `expert_network_payments`
- `expert_network_phase_flags`

## Testing Phase Configuration

### Test Phase-Aware Features

```typescript
import { usePhaseConfig } from '@repo/utils/hooks';

// In your component
const { isPhaseActive } = usePhaseConfig();

// Show different UI based on phase
return (
  <>
    {isPhaseActive('phase1') && <BasicFeature />}
    {isPhaseActive('phase2') && <AdvancedFeature />}
    {isPhaseActive('phase3') && <AIFeature />}
  </>
);
```

## Styling

### Color Scheme

- **Primary**: Blue (#3B82F6)
- **Secondary**: Gray (#6B7280)
- **Success**: Green (#10B981)
- **Warning**: Yellow (#F59E0B)
- **Error**: Red (#EF4444)

### Typography

- **Headings**: Inter / Default font
- **Body**: Inter / Default font
- **Mono**: Fira Code (for code blocks)

## Performance Optimization

### Code Splitting

Each app uses Next.js automatic code splitting. Pages load only required code.

### Image Optimization

Use Next.js Image component:

```typescript
import Image from 'next/image';

<Image
  src="/expert-avatar.jpg"
  alt="Expert avatar"
  width={64}
  height={64}
/>
```

### Data Fetching

Use SWR for efficient caching:

```typescript
import useSWR from 'swr';

const { data, isLoading } = useSWR('/api/requests', fetcher);
```

## Troubleshooting

### Port Already in Use

```bash
# Kill process on port
lsof -ti:3000 | xargs kill -9

# Or use different ports
pnpm dev -- -p 4000
```

### Module Not Found

```bash
# Rebuild from clean state
pnpm clean
pnpm install
pnpm build
```

### Mock Data Not Persisting

- Clear browser localStorage: `localStorage.clear()`
- Check browser console for errors
- Restart dev server: `Ctrl+C` → `pnpm dev`

## Deployment

### Vercel Deployment

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy all apps
vercel deploy

# Deploy specific app
cd apps/client && vercel deploy
```

### Environment Variables on Vercel

1. Go to Vercel Dashboard
2. Select project
3. Settings → Environment Variables
4. Add:
   ```
   NEXT_PUBLIC_ACTIVE_PHASES=phase1,phase2,phase3
   NEXT_PUBLIC_API_URL=https://api.expertnetwork.io
   ```

### Production Checklist

- [ ] All phases configured
- [ ] Environment variables set
- [ ] Database connected (when ready)
- [ ] Authentication enabled
- [ ] Payment processing configured
- [ ] Monitoring/logging set up
- [ ] Error tracking enabled
- [ ] Performance optimized

## Best Practices

### Development

1. Use TypeScript for type safety
2. Component-driven development
3. Reuse shared components
4. Keep mock data realistic
5. Test across all portals

### Code Quality

1. Follow naming conventions
2. Comment complex logic
3. Keep components focused
4. Avoid prop drilling
5. Use custom hooks

### Performance

1. Lazy load heavy components
2. Optimize images
3. Minimize bundle size
4. Use efficient caching
5. Profile regularly

## API Integration (Future)

When integrating with SpringBoot backend:

```typescript
// Example: Replace mock API
// apps/client/lib/api.ts

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080';

export async function getRequests() {
  const response = await fetch(`${API_URL}/requests`, {
    headers: {
      'Authorization': `Bearer ${getToken()}`,
    },
  });
  return response.json();
}
```

## Support & Resources

- **Docs**: See README.md
- **Types**: Check `packages/types/index.ts`
- **Mock Data**: See `packages/mock/api.ts`
- **Configuration**: Edit `packages/config/index.ts`

---

**Ready to build? Start with `pnpm dev` and navigate to the apps!**
