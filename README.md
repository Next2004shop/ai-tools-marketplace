# AI Tools Marketplace - Desktop Application

A comprehensive cross-platform desktop application for discovering and using professional AI tools tailored for civil engineering, mechanical engineering, electrical engineering, and general productivity.

## Features

### 🎯 Core Features
- **AI Tools Marketplace**: Browse and access 17+ professional AI tools
- **Civil Engineering Tools**: Bentley OpenSite+, Autodesk Forma, ALICE Technologies, Buildots, nPlan
- **Mechanical Engineering Tools**: Neural Concept, Ansys AI, PTC Creo, Siemens NX AI
- **Electrical Engineering Tools**: Circuit AI, Power Grid AI, EMag Solver
- **General Productivity Tools**: Flowcase, Perplexity, Matterport Cortex AI, GitHub Copilot, Cursor AI

### 💰 Monetization
- **Freemium Model**: Free tier with limited access
- **Pro Tier**: $29/month with 5,000 credits
- **Enterprise Tier**: Custom pricing with unlimited credits
- **Credit-Based System**: Each tool requires a specific number of credits per use

### 👤 User Management
- User authentication and authorization
- Subscription management
- Credit tracking and usage analytics
- User dashboard with personalized recommendations

### 🛠️ Admin Dashboard
- User management
- Tool management and analytics
- Revenue tracking
- System configuration

### 🎨 User Interface
- Modern, responsive design with Tailwind CSS
- Dark theme optimized for engineering professionals
- Intuitive navigation and search
- Tool filtering by category and features

## Tech Stack

- **Frontend**: React 19 + TypeScript
- **Desktop**: Electron 41
- **Build Tool**: Vite 8
- **Styling**: Tailwind CSS 4
- **State Management**: Zustand
- **Routing**: React Router 7
- **HTTP Client**: Axios
- **Icons**: Lucide React

## Project Structure

```
ai-tools-marketplace/
├── electron/
│   ├── main.ts              # Electron main process
│   └── preload.ts           # Preload script for IPC
├── src/
│   ├── components/          # React components
│   ├── pages/               # Page components
│   ├── store/               # Zustand stores
│   ├── services/            # API services
│   ├── types/               # TypeScript types
│   ├── utils/               # Utility functions
│   ├── assets/              # Images and assets
│   ├── App.tsx              # Main app component
│   ├── main.tsx             # React entry point
│   └── index.css            # Global styles
├── public/                  # Static assets
├── index.html               # HTML template
├── vite.config.ts           # Vite configuration
├── tsconfig.json            # TypeScript configuration
├── tailwind.config.js       # Tailwind configuration
└── package.json             # Dependencies
```

## Getting Started

### Prerequisites
- Node.js 18+ (v22.13.0 recommended)
- npm or pnpm

### Installation

1. **Clone the repository**
```bash
cd ai-tools-marketplace
```

2. **Install dependencies**
```bash
npm install
```

3. **Start development server**
```bash
npm run dev
```

This starts the Vite dev server at `http://localhost:5173`

### Development

#### Run with Electron (Development)
```bash
npm run electron-dev
```

This runs both the Vite dev server and Electron in development mode with hot reload.

#### Build for Production
```bash
npm run build
```

This creates an optimized build in the `dist/` directory.

#### Package as Desktop App
```bash
npm run dist
```

This builds the app and creates a distributable package using electron-builder.

## Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start Vite dev server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run electron` | Run Electron app |
| `npm run electron-dev` | Run Electron with hot reload |
| `npm run electron-build` | Build and package with electron-builder |
| `npm run dist` | Create distributable package |

## Pages & Routes

### Public Routes
- `/` - Landing page with features and pricing
- `/login` - User login
- `/register` - User registration

### Protected Routes
- `/dashboard` - User dashboard with stats and quick actions
- `/marketplace` - Browse all AI tools with filtering
- `/tool/:id` - Detailed tool information and usage
- `/subscription` - Subscription plans and management
- `/settings` - Account and preference settings
- `/admin` - Admin dashboard (admin only)

## AI Tools Categories

### Civil Engineering (5 tools)
- **Bentley OpenSite+**: AI-assisted site design with terrain modeling
- **Autodesk Forma**: Early-stage design and environmental analysis
- **ALICE Technologies**: Construction scheduling optimization
- **Buildots**: Construction progress tracking with computer vision
- **nPlan**: AI-powered project forecasting

### Mechanical Engineering (4 tools)
- **Neural Concept**: Deep learning for physics simulations (CFD/FEA)
- **Ansys AI**: Integrated simulation for structural, thermal, and fluid analysis
- **PTC Creo**: Generative design and CAD optimization
- **Siemens NX AI**: Enhanced CAD/CAM/CAE with predictive modeling

### Electrical Engineering (3 tools)
- **Circuit AI**: AI-powered circuit design and analysis
- **Power Grid AI**: Electrical grid optimization and predictive maintenance
- **EMag Solver**: Electromagnetic field analysis and optimization

### General Productivity (5 tools)
- **Flowcase**: AI-powered proposal automation
- **Perplexity**: Research assistance and documentation analysis
- **Matterport Cortex AI**: 3D digital twins and spatial data extraction
- **GitHub Copilot**: AI code generation and programming assistance
- **Cursor AI**: AI-powered code editor

## Pricing Tiers

### Free
- 100 credits/month
- 5 basic tools
- Community support

### Pro ($29/month)
- 5,000 credits/month
- All 17+ tools
- Priority support
- Advanced analytics

### Enterprise (Custom)
- Unlimited credits
- All tools + custom integrations
- Dedicated support
- API access
- Team collaboration

## Authentication

The app uses a mock authentication system for demonstration. In production, integrate with:
- OAuth 2.0 providers (Google, GitHub)
- JWT-based API authentication
- Stripe for payment processing

## API Integration

The app is designed to integrate with:
- **Tool APIs**: Each tool has an `apiEndpoint` for backend integration
- **Payment Processing**: Stripe integration ready
- **Analytics**: Usage tracking and reporting
- **User Management**: Backend authentication and authorization

## Future Enhancements

1. **Backend Integration**
   - Node.js/Express API server
   - Database (PostgreSQL/MongoDB)
   - Real authentication and authorization

2. **Payment Integration**
   - Stripe payment processing
   - Subscription management
   - Invoice generation

3. **Advanced Features**
   - Real-time collaboration
   - Tool usage history and analytics
   - Custom tool integrations
   - Webhook support

4. **Mobile App**
   - React Native mobile version
   - Cross-platform synchronization

5. **AI Enhancements**
   - Machine learning for tool recommendations
   - Usage pattern analysis
   - Predictive analytics

## Deployment

### Desktop Distribution
1. Build the app: `npm run dist`
2. Distributable packages will be in the `out/` directory
3. Supports Windows (.exe), macOS (.dmg), and Linux (.AppImage)

### Web Version
1. Build: `npm run build`
2. Deploy `dist/` folder to any static hosting (Vercel, Netlify, etc.)

## License

MIT License - See LICENSE file for details

## Support

For issues, feature requests, or questions:
- Create an issue on GitHub
- Contact: support@aitoolsmarketplace.com
- Documentation: https://docs.aitoolsmarketplace.com

## Contributing

Contributions are welcome! Please follow these steps:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## Roadmap

- [ ] Backend API implementation
- [ ] Real payment processing
- [ ] Mobile app (React Native)
- [ ] Advanced analytics dashboard
- [ ] Custom tool integrations
- [ ] Team management features
- [ ] API access for developers
- [ ] Webhook support

---

**Built with ❤️ for engineering professionals worldwide**
