# Expert Network Platform - Quick Reference Card

## 🚀 Quick Start (2 minutes)

```bash
# 1. Install
pnpm install

# 2. Start all apps
pnpm dev

# 3. Open in browser
# Client: http://localhost:3000
# Expert: http://localhost:3001
# Ops: http://localhost:3002
```

## 📁 File Locations

| What | Where |
|------|-------|
| Client App | `apps/client/` |
| Expert App | `apps/expert/` |
| Ops App | `apps/ops/` |
| Shared Types | `packages/types/` |
| Mock API | `packages/mock/` |
| Config System | `packages/config/` |
| Main Docs | `README.md` |
| Setup Guide | `SETUP.md` |
| Deployment | `DEPLOYMENT.md` |
| Backend Integration | `SPRINGBOOT_INTEGRATION.md` |

## 🔧 Common Commands

```bash
# Development
pnpm dev                # Run all apps
pnpm client-dev        # Run client only
pnpm expert-dev        # Run expert only
pnpm ops-dev           # Run ops only

# Building
pnpm build             # Build all apps
pnpm build --filter client  # Build specific app

# Linting
pnpm lint              # Lint all apps

# Clean
pnpm clean             # Clean all .next folders
```

## 🌐 App URLs (Development)

| App | URL | Purpose |
|-----|-----|---------|
| Client | http://localhost:3000 | Client portal |
| Expert | http://localhost:3001 | Expert portal |
| Ops | http://localhost:3002 | Admin dashboard |

## ⚙️ Phase Configuration

### Quick Toggle (Development)

Edit `.env.local` in each app:
```env
NEXT_PUBLIC_ACTIVE_PHASES=phase1,phase2,phase3
```

### Dynamic Toggle (Production)

Ops Dashboard → Settings → Phase Configuration

## 📱 Key Pages

### Client App
- `/` - Dashboard
- `/requests` - My requests
- `/experts` - Find experts
- `/engagements` - Track work
- `/settings` - User settings

### Expert App
- `/` - Dashboard
- `/opportunities` - Find work
- `/engagements` - My work
- `/profile` - My profile
- `/settings` - Expert settings

### Ops App
- `/` - KPIs dashboard
- `/requests` - Manage requests
- `/experts` - Manage experts
- `/engagements` - Monitor work
- `/payments` - Payment management
- `/analytics` - Platform analytics
- `/settings` - Phase config

## 🔑 Key Components

| Component | Location | Purpose |
|-----------|----------|---------|
| Header | `components/layout/header.tsx` | Top navigation |
| Sidebar | `components/layout/sidebar.tsx` | Side navigation |
| RequestCard | `components/cards/request-card.tsx` | Request display |
| ExpertCard | `components/cards/expert-card.tsx` | Expert profile |
| EngagementCard | `components/cards/engagement-card.tsx` | Engagement tracking |
| RequestForm | `components/forms/request-form.tsx` | Submit request |
| ExpertSearchFilter | `components/forms/expert-search-filter.tsx` | Expert search |

## 💾 Mock Data

Data stored in browser localStorage:
- `expert_network_requests` - Request data
- `expert_network_experts` - Expert profiles
- `expert_network_engagements` - Engagements
- `expert_network_payments` - Payment records
- `expert_network_phase_flags` - Phase config

**Clear all**: `localStorage.clear()`

## 🔐 Environment Variables

### Required (All Apps)
```env
NEXT_PUBLIC_ACTIVE_PHASES=phase1,phase2,phase3
```

### Optional
```env
NEXT_PUBLIC_API_URL=http://localhost:8080
NEXT_PUBLIC_ENV=development
NEXT_PUBLIC_ENABLE_PAYMENTS=true
```

## 🎯 Phase System

### Phase 1: MVP ✅
- Request submission
- Expert search
- Basic engagement
- User dashboard

### Phase 2: Advanced 🔧
- Payment processing
- Advanced metrics
- Notifications
- Video calls

### Phase 3: AI 🤖
- AI matching
- Predictions
- Automation
- Mobile apps

## 🚢 Deployment Quick Links

| Platform | Command | Docs |
|----------|---------|------|
| Vercel | `vercel deploy --prod` | DEPLOYMENT.md |
| Docker | `docker-compose up` | DEPLOYMENT.md |
| Kubernetes | `kubectl apply -f k8s/` | DEPLOYMENT.md |
| AWS | `eb deploy` | DEPLOYMENT.md |

## 🔗 Backend Integration

```typescript
// Before: Mock API
import { getRequests } from '@repo/mock';

// After: Real API
import { RequestService } from '@/lib/api-service';
const requests = await RequestService.getRequests();
```

See: SPRINGBOOT_INTEGRATION.md

## 📊 Type System

All types in: `packages/types/index.ts`

Key types:
- `Request` - Expert request
- `Expert` - Expert profile
- `Engagement` - Work engagement
- `Payment` - Payment record

## 🎨 Styling

- **Framework**: Tailwind CSS v4
- **Color Scheme**: Blue primary, gray neutral
- **Components**: shadcn/ui
- **Icons**: lucide-react

## 🧪 Testing

```bash
# Unit tests (when set up)
pnpm test

# E2E tests (when set up)
pnpm test:e2e

# Coverage
pnpm test:coverage
```

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| Port in use | Kill process: `lsof -ti:3000 \| xargs kill -9` |
| Module not found | Reinstall: `pnpm clean && pnpm install` |
| Data not saving | Clear localStorage: `localStorage.clear()` |
| Styles not working | Rebuild: `pnpm build` |

## 📞 Support Resources

- **Setup**: SETUP.md
- **Development**: README.md
- **Deployment**: DEPLOYMENT.md
- **Backend**: SPRINGBOOT_INTEGRATION.md
- **This Card**: QUICK_REFERENCE.md

## 🔄 Development Workflow

1. **Edit code** → Automatic HMR updates
2. **Test locally** → All 3 apps automatically
3. **Toggle features** → Ops Dashboard settings
4. **Commit changes** → Normal git workflow
5. **Deploy** → See DEPLOYMENT.md

## 📦 Dependencies

Core dependencies:
- next@16
- react@19
- typescript@5
- tailwindcss@4
- recharts (charts)
- lucide-react (icons)
- swr (data fetching)

Install new: `pnpm add [package-name]`

## 🎁 What's Included

✅ 3 complete apps (Client, Expert, Ops)
✅ Shared type system
✅ Mock API layer
✅ Phase configuration
✅ Complete documentation
✅ Deployment guides
✅ Backend integration guide
✅ Component library
✅ Utility functions
✅ Custom hooks

## 🚀 Next Steps

1. **Explore**: `pnpm dev` and visit all apps
2. **Understand**: Read README.md
3. **Customize**: Modify components as needed
4. **Integrate**: Follow SPRINGBOOT_INTEGRATION.md
5. **Deploy**: Follow DEPLOYMENT.md

## 💡 Pro Tips

- Use `pnpm -r` to run commands in all workspaces
- Check `.env.example` files for configuration
- Mock API uses localStorage for persistence
- Phase config works across all apps
- UI components are shadcn/ui (copy to any app)
- Types are shared via packages/types

## 📝 Git Workflow

```bash
# Create feature branch
git checkout -b feature/my-feature

# Make changes
git add .
git commit -m "Add feature"

# Push and PR
git push origin feature/my-feature
```

## 🔔 Important Files

| File | Purpose |
|------|---------|
| `pnpm-workspace.yaml` | Workspace config |
| `packages/types/index.ts` | Type definitions |
| `packages/config/index.ts` | Phase config |
| `packages/mock/api.ts` | Mock API |
| `.env.example` files | Configuration template |

---

**Save this card for quick reference during development!**

Print or bookmark: Everything you need to know about the Expert Network Platform.
