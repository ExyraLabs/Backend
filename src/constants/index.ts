// API Constants
export const API_ENDPOINTS = {
  COINGECKO_BASE: "https://api.coingecko.com/api/v3",
  ETHERSCAN_BASE: "https://api.etherscan.io/api",
  INFURA_BASE: "https://mainnet.infura.io/v3",
} as const;

// HTTP Status Codes
export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  INTERNAL_SERVER_ERROR: 500,
  SERVICE_UNAVAILABLE: 503,
} as const;

// Error Messages
export const ERROR_MESSAGES = {
  INVALID_REQUEST: "Invalid request parameters",
  UNAUTHORIZED: "Unauthorized access",
  NOT_FOUND: "Resource not found",
  INTERNAL_ERROR: "Internal server error",
  RATE_LIMIT_EXCEEDED: "Rate limit exceeded",
  TOKEN_NOT_FOUND: "Token not found",
  INVALID_ADDRESS: "Invalid Ethereum address",
  INSUFFICIENT_FUNDS: "Insufficient funds",
  NETWORK_ERROR: "Network error occurred",
} as const;

// Supported Networks
export const NETWORKS = {
  ETHEREUM: {
    chainId: 1,
    name: "Ethereum Mainnet",
    rpcUrl: `https://mainnet.infura.io/v3/${process.env.NEXT_PUBLIC_INFURA_ID}`,
    explorerUrl: "https://etherscan.io",
    nativeCurrency: {
      name: "Ether",
      symbol: "ETH",
      decimals: 18,
    },
  },
  POLYGON: {
    chainId: 137,
    name: "Polygon Mainnet",
    rpcUrl: "https://polygon-rpc.com",
    explorerUrl: "https://polygonscan.com",
    nativeCurrency: {
      name: "MATIC",
      symbol: "MATIC",
      decimals: 18,
    },
  },
  BSC: {
    chainId: 56,
    name: "BNB Smart Chain",
    rpcUrl: "https://bsc-dataseed.binance.org",
    explorerUrl: "https://bscscan.com",
    nativeCurrency: {
      name: "BNB",
      symbol: "BNB",
      decimals: 18,
    },
  },
} as const;

// Common Token Addresses (Ethereum Mainnet)
export const TOKEN_ADDRESSES = {
  ETH: "0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE",
  USDC: "0xA0b86a33E6441b83e0B83AE1c6e3F7eC9b8B1c8a",
  USDT: "0xdAC17F958D2ee523a2206206994597C13D831ec7",
  DAI: "0x6B175474E89094C44Da98b954EedeAC495271d0F",
  WBTC: "0x2260FAC5E5542a773Aa44fBCfeDf7C193bc2C599",
  WETH: "0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2",
} as const;

// Gas Limits
export const GAS_LIMITS = {
  SIMPLE_TRANSFER: 21000n,
  ERC20_TRANSFER: 65000n,
  UNISWAP_SWAP: 180000n,
  CONTRACT_INTERACTION: 150000n,
} as const;

// Rate Limiting
export const RATE_LIMITS = {
  COINGECKO_FREE: 10, // requests per minute
  COINGECKO_PRO: 50, // requests per minute
  ETHERSCAN: 5, // requests per second
  DEFAULT_API: 100, // requests per minute
} as const;

// Cache Durations (in seconds)
export const CACHE_DURATIONS = {
  TOKEN_PRICES: 60, // 1 minute
  GAS_PRICES: 30, // 30 seconds
  TOKEN_LIST: 3600, // 1 hour
  EXCHANGE_RATES: 300, // 5 minutes
} as const;

// Pagination Defaults
export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 20,
  MAX_LIMIT: 100,
} as const;

// Database Collections
export const DB_COLLECTIONS = {
  USERS: "users",
  TOKENS: "tokens",
  PRICES: "prices",
  TRANSACTIONS: "transactions",
  SESSIONS: "sessions",
  COPILOT_SESSIONS: "copilot_sessions",
} as const;

// Environment Variables
export const ENV_VARS = {
  REQUIRED: [
    "MONGODB_CONNECTION_STRING",
    "OPENAI_API_KEY",
    "NEXT_PUBLIC_COINGECKO_API_KEY",
    "NEXT_PUBLIC_INFURA_ID",
  ],
  OPTIONAL: [
    "ANTHROPIC_API_KEY",
    "ETHERSCAN_API_KEY",
    "NEXT_PUBLIC_DEEPSEEK_API_KEY",
  ],
} as const;

// API Versions
export const API_VERSIONS = {
  V1: "/api/v1",
  CURRENT: "/api/v1",
} as const;

// Decimal Precision
export const DECIMAL_PRECISION = {
  PRICE: 6,
  PERCENTAGE: 2,
  TOKEN_AMOUNT: 18,
  GAS_PRICE: 2,
} as const;

// Regular Expressions
export const REGEX = {
  ETHEREUM_ADDRESS: /^0x[a-fA-F0-9]{40}$/,
  PRIVATE_KEY: /^0x[a-fA-F0-9]{64}$/,
  EMAIL: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  USERNAME: /^[a-zA-Z0-9_]{3,20}$/,
} as const;
