// API Response Types
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// Database Types
export interface DatabaseDocument {
  _id?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

// Token Types
export interface Token {
  id: string;
  symbol: string;
  name: string;
  address: string;
  decimals: number;
  logoURI?: string;
  chainId: number;
}

// Price Types
export interface TokenPrice {
  tokenId: string;
  symbol: string;
  price: number;
  change24h: number;
  marketCap: number;
  timestamp: Date;
}

// Gas Types
export interface GasEstimate {
  gasUnits: string;
  gasPriceGwei: string;
  gasCostEth: string;
  gasCostUsdc: string;
  gasSpeed: "safe" | "standard" | "fast";
}

// Trading Types
export interface SwapQuote {
  tokenIn: Token;
  tokenOut: Token;
  amountIn: string;
  amountOut: string;
  priceImpact: number;
  gasEstimate: GasEstimate;
  route: string[];
}

// User Types
export interface User extends DatabaseDocument {
  address: string;
  email?: string;
  username?: string;
  preferences?: UserPreferences;
}

export interface UserPreferences {
  theme: "light" | "dark";
  defaultSlippage: number;
  gasSpeed: "safe" | "standard" | "fast";
}

// Error Types
export interface ApiError {
  code: string;
  message: string;
  details?: any;
}

// Request Types
export interface PaginationParams {
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
}

export interface SearchParams {
  query: string;
  filters?: Record<string, any>;
}

// AI/ML Types
export interface CopilotMessage {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
  timestamp: Date;
  metadata?: Record<string, any>;
}

export interface CopilotSession extends DatabaseDocument {
  sessionId: string;
  userId?: string;
  messages: CopilotMessage[];
  status: "active" | "completed" | "error";
}

// Blockchain Types
export interface BlockchainNetwork {
  chainId: number;
  name: string;
  rpcUrl: string;
  explorerUrl: string;
  nativeCurrency: {
    name: string;
    symbol: string;
    decimals: number;
  };
}

// Environmental Types
export interface EnvironmentConfig {
  NODE_ENV: string;
  PORT: number;
  MONGODB_CONNECTION_STRING: string;
  OPENAI_API_KEY: string;
  COINGECKO_API_KEY: string;
  INFURA_ID: string;
}
