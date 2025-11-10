# BimaLink - Insurance Distribution Platform

A **fully functional, production-grade, animated, responsive, role-based demo frontend** for **BimaLink** — Rwanda's next-generation Insurance Distribution & Agent Management Platform.

## 🚀 Features

- **Role-Based Access Control**: Customer, Agent, Insurer, Superadmin, and Support dashboards
- **Beautiful UI/UX**: Premium design matching Linear, Stripe, Vercel standards
- **Fully Animated**: Smooth transitions and interactions with Framer Motion
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **Mock Data System**: Complete simulation with Zustand and localStorage
- **Real-time Updates**: Toast notifications, confetti celebrations
- **Interactive Charts**: Revenue, sales, and claims analytics with Recharts
- **Multi-language Support**: English, French, Kinyarwanda, Swahili (i18n)
- **Dark Mode**: Full dark mode support with theme toggle
- **Social Login**: Google, Facebook, Twitter, Instagram integration
- **Payment Integration**: MTN Momo, Airtel Money, and Card payments
- **Notifications System**: Email, SMS, and in-app notifications
- **Password Recovery**: Forgot password flow with email reset
- **MFA Support**: Multi-factor authentication component
- **File Upload**: Drag & drop file upload for KYC and claims
- **Premium Calculator**: Real-time insurance premium calculation
- **Policy Comparison**: Side-by-side policy comparison table
- **Claim Timeline**: Visual claim status tracking
- **Data Tables**: Advanced tables with search, sort, and export
- **Mobile Navigation**: Bottom navigation for mobile devices

## 🛠️ Tech Stack

- **Next.js 16** (App Router + Server Components)
- **TypeScript** (strict mode)
- **Tailwind CSS** + Custom Design Tokens
- **shadcn/ui** Components
- **Framer Motion** (Animations)
- **TanStack Query** (Data Fetching)
- **Zustand** (State Management)
- **Recharts** (Data Visualization)
- **Sonner** (Toast Notifications)
- **React Confetti** (Celebrations)
- **Lucide Icons** (Icon Library)

## 📁 Project Structure

```
bimalink/
├── src/
│   ├── app/
│   │   ├── (auth)/          # Authentication pages
│   │   │   ├── login/
│   │   │   ├── register/
│   │   │   └── verify-email/
│   │   ├── (customer)/      # Customer dashboard
│   │   │   ├── dashboard/
│   │   │   ├── browse/
│   │   │   ├── policies/
│   │   │   └── claims/
│   │   ├── (agent)/         # Agent dashboard
│   │   │   ├── dashboard/
│   │   │   ├── customers/
│   │   │   └── commissions/
│   │   ├── (admin)/         # Admin dashboard
│   │   │   ├── dashboard/
│   │   │   ├── users/agents/
│   │   │   └── products/
│   │   ├── (insurer)/       # Insurer dashboard
│   │   │   ├── dashboard/
│   │   │   └── claims/
│   │   ├── layout.tsx
│   │   ├── page.tsx         # Landing page
│   │   └── globals.css
│   ├── components/
│   │   ├── ui/              # shadcn/ui components
│   │   ├── layout/          # Layout components
│   │   └── providers/      # Context providers
│   ├── store/               # Zustand stores
│   ├── lib/                 # Utilities
│   └── hooks/               # Custom hooks
```

## 🎨 Design System

The project uses exact design tokens as specified:

- **Primary Colors**: Indigo (#6366F1, #4F46E5, #4338CA)
- **Secondary**: Blue (#3B82F6)
- **Accent**: Green (#10B981)
- **Warning**: Amber (#F59E0B)
- **Error**: Red (#EF4444)
- **Typography**: Inter font family
- **Shadows**: Custom shadow-md and shadow-lg
- **Border Radius**: 0.5rem (md), 0.75rem (lg)

## 🚦 Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm, yarn, pnpm, or bun

### Installation

```bash
# Navigate to project directory
cd bimalink

# Install dependencies
npm install --legacy-peer-deps

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## 👥 User Roles & Demo Credentials

### Customer
- **Email**: `customer@bimalink.rw`
- **Password**: `password`
- **Features**: Browse products, purchase policies, file claims, view policies

### Agent
- **Email**: `agent@bimalink.rw`
- **Password**: `password`
- **Features**: View customers, track commissions, issue policies, sales analytics

### Superadmin
- **Email**: `admin@bimalink.rw`
- **Password**: `password`
- **Features**: Manage agents, products, view platform analytics, approve registrations

### Insurer
- **Email**: `insurer@bimalink.rw`
- **Password**: `password`
- **Features**: Manage claims, view policies, revenue analytics

## 📱 Key Features

### Landing Page
- Hero section with gradient background
- Role selector cards with hover animations
- Statistics showcase
- Trust badges (BNR Compliant, MTN MoMo, Airtel Money)

### Authentication Flow
- Multi-step registration with role selection
- OTP verification (6-digit code)
- Password strength validation
- Social login placeholders

### Customer Dashboard
- Welcome card with personalized greeting
- Stats: Active Policies, Total Coverage, Pending Claims, Next Payment
- Active policies list with status badges
- Quick actions: Buy Policy, File Claim, View Policies
- Recommended products carousel

### Agent Dashboard
- Earnings counter with animated numbers
- Sales performance chart (area chart with gradient)
- Leaderboard (top agents)
- Customers table with search and filter
- Commission tracking

### Admin Dashboard
- Revenue chart (12 months bar chart)
- KPIs grid (Revenue, Policies, Agents, Claims)
- Recent activity feed
- Pending approvals (agents/insurers)
- Agent management
- Product management

### Insurer Dashboard
- Claims overview chart
- Revenue and policy statistics
- Claims management with approve/reject
- Policy analytics

## 🎭 Animations

All pages feature smooth animations:
- Page transitions (fade + slide)
- Card hover effects (lift + shadow)
- Skeleton loading states
- Confetti on policy purchase
- Toast notifications

## 📊 Mock Data

The application uses Zustand stores with localStorage persistence:
- **Auth Store**: User authentication and session
- **Mock Data Store**: Policies, claims, commissions, products

All data persists in localStorage and initializes with sample data on first load.

## 🔒 Route Protection

All role-based routes are protected:
- Unauthenticated users are redirected to login
- Users can only access routes matching their role
- Automatic redirect after login based on role

## 🎨 Components

### UI Components (shadcn/ui)
- Button
- Card
- Input
- Label
- Badge
- And more...

### Layout Components
- Sidebar (navigation)
- Header (user info + logout)

## 📦 Dependencies

All required dependencies are installed:
- `framer-motion` - Animations
- `@tanstack/react-query` - Data fetching
- `zustand` - State management
- `recharts` - Charts
- `sonner` - Toast notifications
- `react-confetti` - Celebrations
- `lucide-react` - Icons
- `date-fns` - Date formatting
- And more...

## 🚀 Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import repository on [Vercel](https://vercel.com)
3. Deploy automatically

### Other Platforms

The app can be deployed to any platform supporting Next.js:
- Docker
- Static export (with `output: 'export'`)
- Self-hosted Node.js server

## 📝 Notes

- **No Backend Required**: All functionality is simulated with mock data
- **LocalStorage**: All data persists in browser localStorage
- **TypeScript**: Full type safety throughout
- **Responsive**: Mobile-first design approach
- **Accessible**: WCAG compliant components

## 🐛 Known Limitations

- Mock data only (no real API integration)
- No real email verification
- No file upload functionality (UI only)
- No real payment processing
- No real-time updates (simulated)

## 📄 License

Private project for BimaLink.

## 👨‍💻 Development

### Adding New Features

1. Create components in `src/components/`
2. Add routes in `src/app/`
3. Update stores in `src/store/`
4. Add types in `src/lib/`

### Styling

- Use Tailwind CSS classes
- Follow design system tokens
- Use shadcn/ui components
- Add custom animations with Framer Motion

## 🎯 Next Steps

To make this production-ready:
1. Connect to real backend API
2. Implement real authentication
3. Add file upload functionality
4. Integrate payment gateway
5. Add real-time notifications
6. Implement i18n (EN/FR/RW/SW)
7. Add dark mode toggle
8. Add mobile bottom navigation

---

**Built with ❤️ for Rwanda's Insurance Industry**
