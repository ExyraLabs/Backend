# Exyra AI DeFi Assistant - Backend API

A Next.js-based backend API powering Exyra's AI DeFi assistant, providing intelligent chat responses, real-time market data, gas estimation, and seamless DeFi protocol integration.

## 🚀 Overview

This backend serves as the intelligence layer for Exyra's DeFi assistant, offering:

- **🤖 CopilotKit AI Integration**: Advanced conversational AI for DeFi guidance
- **💰 Real-Time Market Data**: Token prices, yields, and market intelligence
- **⛽ Gas Optimization**: Smart gas price tracking and cost estimation  
- **🔗 Multi-Chain Support**: Cross-chain protocol data and analytics
- **📊 DeFi Intelligence**: Protocol analysis, risk assessment, and yield optimization
- **🔒 Secure Architecture**: Non-custodial design with comprehensive security

## 🛠 Tech Stack

- **Framework**: Next.js 15.4.3 with App Router  
- **Runtime**: Bun (recommended) or Node.js 18+
- **Language**: TypeScript with full type safety
- **Database**: MongoDB for chat history and user preferences
- **AI Platform**: CopilotKit with OpenAI/Anthropic integration
- **Blockchain APIs**: Ethers.js, Viem for multi-chain interaction
- **Market Data**: CoinGecko, Infura, Etherscan integration

## 📁 Project Structure

```
src/
├── app/
│   └── api/                 # API route handlers
│       ├── copilotkit/      # AI conversation endpoints
│       ├── health/          # System health monitoring
│       ├── tokens/          # Token price and data APIs
│       └── gas/             # Gas estimation endpoints
├── lib/                     # Core business logic
│   ├── mongodb.ts           # Database connection and models
│   ├── coingecko.ts         # Market data integration
│   ├── ethereum.ts          # Blockchain utilities
│   └── ai.ts                # AI service configurations
├── types/                   # TypeScript type definitions
├── utils/                   # Shared utility functions
│   ├── api.ts               # HTTP client utilities
│   ├── validation.ts        # Input validation
│   └── errors.ts            # Error handling
└── constants/               # Application constants
    ├── chains.ts            # Blockchain configurations  
    ├── protocols.ts         # DeFi protocol definitions
    └── responses.ts         # API response templates
```

## 🔌 API Endpoints

### System Health
- `GET /api/health` - System status, uptime, and performance metrics

### AI Assistant  
- `POST /api/copilotkit` - Intelligent DeFi conversation endpoint
  - Natural language query processing
  - Personalized DeFi recommendations
  - Multi-turn conversation support
  - Context-aware responses

### Market Data
- `GET /api/tokens?symbol={SYMBOL}` - Token data by symbol (BTC, ETH, etc.)
- `GET /api/tokens?id={COINGECKO_ID}` - Token data by CoinGecko ID
- `GET /api/yields` - Current DeFi protocol yields and APYs
- `GET /api/protocols` - Supported DeFi protocol information

### Blockchain Utilities
- `GET /api/gas` - Current gas prices for optimal transaction timing
- `GET /api/gas?gasUnits={UNITS}&speed={SPEED}` - Custom gas cost estimation
- `GET /api/chains` - Multi-chain network information and status

### Examples

**Get ETH Price:**
```bash
curl "http://localhost:3001/api/tokens?symbol=ETH"
```

**AI Conversation:**
```bash
curl -X POST "http://localhost:3001/api/copilotkit" \
  -H "Content-Type: application/json" \
  -d '{
    "messages": [{"role": "user", "content": "How can I earn 5% APY on USDC?"}],
    "context": {"riskTolerance": "medium"}
  }'
```

**Gas Estimation:**
```bash
curl "http://localhost:3001/api/gas?gasUnits=180000&speed=fast"
```

## ⚡ Quick Start

### Prerequisites

- **Bun** 1.0+ (recommended) or Node.js 18+
- **MongoDB** instance (local or cloud)
- **API Keys** for external services (see Environment Variables)

### Installation

1. **Navigate to backend directory:**
```bash
cd backend
```

2. **Install dependencies:**
```bash
# Using Bun (recommended)
bun install

# Or using npm
npm install
```

3. **Environment setup:**
```bash
cp .env.example .env
```

4. **Configure environment variables** (see section below)

5. **Start development server:**
```bash
# Using Bun
bun dev

# Or using npm  
npm run dev
```

The API will be available at `http://localhost:3001`

### Production Deployment

```bash
# Build the application
bun run build

# Start production server  
bun start
```

## Project Structure

```
src/
├── app/
│   └── api/                 # API routes
│       ├── copilotkit/      # AI assistant endpoints
│       ├── health/          # Health check
│       ├── tokens/          # Token data endpoints
│       └── gas/             # Gas estimation endpoints
├── lib/                     # Core utilities
│   ├── mongodb.ts           # Database connection
│   ├── coingecko.ts         # CoinGecko API client
│   ├── uniswap.ts           # Gas calculation service
│   └── api.ts               # HTTP client utilities
├── types/                   # TypeScript definitions
├── utils/                   # Helper functions
└── constants/               # Application constants
```

## 🔧 Environment Variables

Create a `.env` file in the backend directory with the following variables:

### Required Configuration

```bash
# Database
MONGODB_CONNECTION_STRING=mongodb://localhost:27017/exyra
# or MongoDB Atlas: mongodb+srv://username:password@cluster.mongodb.net/exyra

# AI Services (at least one required)
OPENAI_API_KEY=sk-your-openai-api-key
# Get from: https://platform.openai.com/api-keys

# Market Data  
NEXT_PUBLIC_COINGECKO_API_KEY=your-coingecko-api-key
# Get from: https://www.coingecko.com/en/api

# Blockchain Data
NEXT_PUBLIC_INFURA_ID=your-infura-project-id  
# Get from: https://infura.io/dashboard
```

### Optional Configuration

```bash  
# Additional AI Provider
ANTHROPIC_API_KEY=sk-ant-your-anthropic-key
# Get from: https://console.anthropic.com/

# Enhanced Blockchain Data
ETHERSCAN_API_KEY=your-etherscan-api-key
# Get from: https://etherscan.io/apis

# Server Configuration
PORT=3001
NODE_ENV=development

# Rate Limiting
RATE_LIMIT_WINDOW_MS=60000
RATE_LIMIT_MAX_REQUESTS=100

# Logging
LOG_LEVEL=info
ENABLE_REQUEST_LOGGING=true
```

### Environment Variable Details

| Variable | Description | Required | Default |
|----------|-------------|----------|---------|
| `MONGODB_CONNECTION_STRING` | MongoDB connection URL | ✅ | - |
| `OPENAI_API_KEY` | OpenAI API key for AI features | ✅ | - |
| `NEXT_PUBLIC_COINGECKO_API_KEY` | CoinGecko API for token prices | ✅ | - |
| `NEXT_PUBLIC_INFURA_ID` | Infura project ID for blockchain data | ✅ | - |
| `ANTHROPIC_API_KEY` | Anthropic Claude API key | ❌ | - |
| `ETHERSCAN_API_KEY` | Etherscan API for enhanced data | ❌ | - |
| `PORT` | Server port number | ❌ | 3001 |
| `NODE_ENV` | Environment mode | ❌ | development |

### Getting API Keys

1. **OpenAI**: Visit [platform.openai.com](https://platform.openai.com/api-keys)
   - Create account and add billing method
   - Generate new API key
   - Monitor usage to avoid unexpected charges

2. **CoinGecko**: Visit [coingecko.com/en/api](https://www.coingecko.com/en/api)
   - Free tier includes 10,000 requests/month
   - Pro plans available for higher usage

3. **Infura**: Visit [infura.io](https://infura.io/dashboard)
   - Free tier includes 100,000 requests/day
   - Create new project and copy Project ID

4. **MongoDB**: 
   - **Local**: Install MongoDB locally
   - **Cloud**: Use [MongoDB Atlas](https://cloud.mongodb.com) free tier

## Usage Examples

### Get Token Price
```bash
curl "http://localhost:3001/api/tokens?id=bitcoin"
```

### Search Tokens
```bash
curl "http://localhost:3001/api/tokens?symbol=ETH"
```

### Get Gas Estimates
```bash
curl "http://localhost:3001/api/gas"
```

### Custom Gas Calculation
```bash
curl "http://localhost:3001/api/gas?gasUnits=180000&speed=fast"
```

## 🔧 Development

### Available Scripts

```bash
# Development
bun dev              # Start development server with hot reload
bun dev:debug        # Start with debugging enabled

# Building  
bun build            # Build for production
bun build:analyze    # Build and analyze bundle size

# Production
bun start            # Start production server
bun start:prod       # Start with production optimizations

# Maintenance
bun lint             # Run ESLint code analysis
bun lint:fix         # Fix auto-fixable ESLint issues
bun type-check       # Run TypeScript type checking
bun clean            # Clean build artifacts and cache
```

### Development Workflow

1. **Start development server:**
   ```bash
   bun dev
   ```

2. **Test API endpoints:**
   ```bash
   # Health check
   curl http://localhost:3001/api/health
   
   # Token price
   curl "http://localhost:3001/api/tokens?symbol=ETH"
   
   # Gas estimation  
   curl http://localhost:3001/api/gas
   ```

3. **Monitor logs** for errors and performance insights

4. **Test AI features** by connecting the frontend application

### Adding New Features

#### New API Endpoint
1. **Create route file:**
   ```typescript
   // src/app/api/new-feature/route.ts
   import { NextRequest, NextResponse } from 'next/server';
   import { createApiResponse } from '@/utils';

   export async function GET(request: NextRequest) {
     try {
       // Your logic here
       const data = { message: 'Hello World' };
       return NextResponse.json(createApiResponse(data));
     } catch (error) {
       console.error('API Error:', error);
       return NextResponse.json(
         createApiResponse(null, 'Internal server error', false),
         { status: 500 }
       );
     }
   }
   ```

2. **Add utility functions** to `/src/lib/`
3. **Update types** in `/src/types/`
4. **Add tests** (coming soon)

#### New AI Capability
1. **Extend CopilotKit configuration** in `/src/app/api/copilotkit/`
2. **Add new tool definitions** for AI function calling
3. **Update conversation context** handling
4. **Test with frontend integration**

### Code Standards

- **TypeScript**: Full type safety required
- **ESLint**: Follow configured rules
- **Prettier**: Auto-formatting enabled
- **Error Handling**: Comprehensive try-catch blocks
- **Logging**: Structured logging for debugging
- **Documentation**: JSDoc comments for complex functions

## 🚀 Deployment Options

### Vercel (Recommended)

**Best for**: Serverless deployment with automatic scaling

1. **Connect to Vercel:**
   ```bash
   # Install Vercel CLI
   npm i -g vercel
   
   # Deploy
   vercel
   ```

2. **Configure environment variables** in Vercel dashboard
3. **Set up MongoDB Atlas** for production database
4. **Configure custom domain** (optional)

**Pros**: Zero configuration, automatic scaling, global CDN
**Cons**: Cold starts, function timeouts for long operations

### Railway 

**Best for**: Simple deployment with persistent storage

1. **Connect GitHub repository** to Railway
2. **Add MongoDB service** or connect external database
3. **Configure environment variables** in Railway dashboard
4. **Deploy automatically** on git push

**Pros**: Persistent storage, simple pricing, good for development
**Cons**: Limited geographic regions

### DigitalOcean App Platform

**Best for**: Full control with managed infrastructure

1. **Create App Platform app** from GitHub
2. **Configure build and run commands:**
   - Build: `bun run build`
   - Run: `bun start`
3. **Add managed MongoDB database**
4. **Set environment variables**

**Pros**: Predictable pricing, managed databases, good performance
**Cons**: More complex setup

### Docker Deployment

**Best for**: Self-hosted or Kubernetes deployment

1. **Create Dockerfile:**
   ```dockerfile
   FROM oven/bun:1.0-alpine as base
   WORKDIR /app

   # Copy package files
   COPY package.json bun.lock* ./
   RUN bun install --frozen-lockfile

   # Copy source code
   COPY . .

   # Build application
   RUN bun run build

   # Production stage
   FROM oven/bun:1.0-alpine as production
   WORKDIR /app

   COPY --from=base /app/.next ./.next
   COPY --from=base /app/package.json ./
   COPY --from=base /app/node_modules ./node_modules

   EXPOSE 3001
   CMD ["bun", "start"]
   ```

2. **Build and run:**
   ```bash
   docker build -t exyra-backend .
   docker run -p 3001:3001 --env-file .env exyra-backend
   ```

### Performance Optimization

#### Production Build
```bash
# Optimize for production
NODE_ENV=production bun run build

# Analyze bundle size
npx @next/bundle-analyzer
```

#### Database Optimization
- **Connection pooling**: Configure MongoDB connection limits
- **Indexing**: Add indexes for frequently queried fields
- **Caching**: Implement Redis for API response caching

#### Monitoring
- **Health checks**: Use `/api/health` for uptime monitoring
- **Error tracking**: Integrate Sentry or similar service
- **Performance**: Monitor API response times and memory usage

## 🤝 Contributing

We welcome contributions to improve Exyra's backend services!

### Getting Started
1. **Fork the repository** on GitHub
2. **Clone your fork:**
   ```bash
   git clone https://github.com/your-username/exyra-backend.git
   cd exyra-backend/backend
   ```
3. **Install dependencies:**
   ```bash
   bun install
   ```
4. **Set up environment** following the Quick Start guide
5. **Create feature branch:**
   ```bash
   git checkout -b feature/amazing-feature
   ```

### Development Guidelines

#### Code Quality
- Follow TypeScript best practices
- Write self-documenting code with clear variable names
- Add JSDoc comments for public APIs
- Use consistent error handling patterns

#### Testing (Coming Soon)
- Unit tests for utility functions
- Integration tests for API endpoints
- End-to-end tests with frontend
- Performance tests for AI endpoints

#### Pull Request Process
1. **Update documentation** if needed
2. **Test thoroughly** on your local environment
3. **Follow commit conventions:**
   ```
   feat: add new token price caching
   fix: resolve gas estimation error
   docs: update API documentation
   ```
4. **Submit pull request** with clear description

### Areas for Contribution

#### High Priority
- **Caching layer**: Redis integration for better performance
- **Rate limiting**: Advanced rate limiting with user tiers
- **Testing suite**: Comprehensive test coverage
- **Monitoring**: Detailed metrics and alerting

#### Medium Priority  
- **New integrations**: Additional DeFi protocols
- **Performance**: Query optimization and caching
- **Security**: Enhanced security measures
- **Documentation**: API examples and tutorials

#### Future Features
- **GraphQL API**: Alternative to REST endpoints
- **WebSocket support**: Real-time data streaming
- **Advanced AI**: Custom model fine-tuning
- **Analytics**: User behavior and usage analytics

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🔗 Related Projects

- **[Exyra Frontend](../app/)**: React-based user interface
- **[Exyra Docs](../docs/)**: Documentation and guides
- **[Exyra Mobile](https://github.com/ExyraLabs/mobile)**: Mobile application (coming soon)

## 📞 Support & Community

### Getting Help
- **Documentation**: [docs.exyra.ai](https://docs.exyra.ai)
- **GitHub Issues**: [Create an issue](https://github.com/ExyraLabs/exyra/issues)
- **Community Discord**: [Join our Discord](https://discord.gg/exyra)
- **Telegram**: [@ExyraLabs](https://t.me/ExyraLabs)

### For Developers
- **API Questions**: Use GitHub Discussions
- **Bug Reports**: Create detailed GitHub issues
- **Feature Requests**: Submit enhancement proposals
- **Security Issues**: Email security@exyra.ai

### Stay Updated
- **Twitter**: [@ExyraLabs](https://x.com/ExyraLabs)
- **Medium**: [Technical blog posts](https://exyralabs.medium.com)
- **GitHub**: Watch repository for updates
- **Newsletter**: Subscribe at [exyra.ai](https://exyra.ai)

---

**Built with ❤️ by the Exyra team**

*Empowering the future of DeFi through intelligent AI assistance*
