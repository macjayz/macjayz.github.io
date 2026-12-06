// Personal details and projects shown across the site (from the CV).
export const profile = {
  name: 'Mangai Machen John',
  role: 'Backend Engineer',
  location: 'Abuja, Nigeria',
  email: 'macjayz90s@gmail.com',
  phone: '+234 903 738 3530',
  github: 'https://github.com/macjayz',
  linkedin: 'https://www.linkedin.com/in/jayces-john-246b50431',
};

export const projectCategories = [
  { id: 'web3', anchor: 'brown', label: 'Infrastructure' },
  { id: 'products', anchor: 'dark', label: 'Products' },
  { id: 'backend', anchor: 'vintage', label: 'Backend' },
];

export const projects = [
  {
    category: 'web3',
    title: 'Heightproof',
    image: '/assets/images/projects/heightproof.jpg',
    link: { label: 'GitHub ↗', href: 'https://github.com/macjayz/heightproof' },
    description:
      'Self-hosted observability for EVM JSON-RPC traffic that catches the failures hiding behind 200 OK: stale chain heads, cross-provider disagreement at the same block height, silent nulls and reorg lag. Its reliability study of 13 public endpoints found that Arbitrum One\'s official RPC dates every eth_getLogs result 1 January 1970 (OffchainLabs/nitro#4780). TypeScript · Fastify · Redis Streams · PostgreSQL · Kubernetes',
  },
  {
    category: 'web3',
    title: 'VolatilityShieldHook',
    image: '/assets/images/projects/volatilityshieldhook.jpg',
    link: { label: 'GitHub ↗', href: 'https://github.com/macjayz/volatilityshieldhook' },
    description:
      'Uniswap V4 hook that sets each swap\'s LP fee from recent price volatility and charges extra for swaps that reverse direction inside one block. Tested with fuzz and invariant suites against a real PoolManager and on an Ethereum mainnet fork, and backtested on 30 days of real ETH/USDC swaps (47,549 swaps, $137.3M). Not audited. Solidity · Foundry · Uniswap V4',
  },
  {
    category: 'web3',
    title: 'SpendShield',
    image: '/assets/images/projects/spendshield.jpg',
    link: { label: 'GitHub ↗', href: 'https://github.com/macjayz/spendshield' },
    description:
      'A vault that gives an AI agent a scoped, revocable spending allowance instead of a wallet: a cap per payment, a daily budget, approved merchants and an expiry, all enforced by the contract. In the live demo a prompt-injected agent tries to pay an attacker; every attempt reverts on chain and the third strike locks the agent out with no human involved. Ships as an MCP server so any MCP-capable AI can pay through it. Solidity · Foundry · TypeScript · Next.js · viem · MCP',
  },
  {
    category: 'web3',
    title: 'SwapGuard',
    image: '/assets/images/projects/swapguard.jpg',
    link: { label: 'GitHub ↗', href: 'https://github.com/macjayz/swapguard' },
    description:
      'The trading side of SpendShield, built at ETHGlobal Agentic Markets. An AI agent may swap the owner\'s tokens only within allowlists, per-swap and daily caps and a slippage floor; the output always returns to the owner\'s vault, and three blocked swaps lock the agent out. Runs on Uniswap v4 (Sepolia) and SaucerSwap (Hedera), with a Claude trader that logs each decision to HCS. 20 tests on a real v4 PoolManager, including fuzz tests. Solidity · Foundry · Uniswap V4 · Hedera · TypeScript',
  },
  {
    category: 'products',
    title: 'InkKrystal',
    image: '/assets/images/projects/inkkrystal.jpg',
    link: { label: 'Visit ↗', href: 'https://inkkrystal.com' },
    description:
      'Production website and iOS/Android reading app for a fiction publisher, with 10,000+ users: book discovery, reading, author onboarding and manuscript submission, plus writer, editor and admin workflows for contracts, royalties and subscriptions. React · TypeScript · Supabase · Sanity · Capacitor',
  },
  {
    category: 'products',
    title: 'Production Web Platforms',
    image: '/assets/images/projects/platforms.jpg',
    link: { label: 'Client work' },
    description:
      'Client and internal applications combining dashboards, authentication, APIs, database workflows and third-party integrations, built, hosted, monitored and maintained end to end. Node.js · Laravel · React · PostgreSQL · AWS',
  },
  {
    category: 'backend',
    title: 'Badge Verification',
    image: '/assets/images/projects/badge-verification.jpg',
    link: { label: 'GitHub ↗', href: 'https://github.com/macjayz/badge-verification' },
    description:
      'Credentialing system for communities and DAOs with rule-based badge eligibility, SIWE sign-in, Privado ID zero-knowledge identity proofs, X and Discord OAuth, Snapshot vote checks, an ERC-5192 soulbound badge contract and WebSocket-powered dashboards. Node.js · TypeScript · PostgreSQL · Redis · Solidity',
  },
  {
    category: 'web3',
    title: 'Xeinon',
    image: '/assets/images/projects/xeinon.jpg',
    link: { label: 'GitHub ↗', href: 'https://github.com/macjayz/xeinon' },
    description:
      'Real-time Base token discovery platform that detects, indexes, classifies and tracks new tokens from creation through market activity, enriched with pricing and liquidity data. React · TypeScript · Supabase · viem · WebSockets',
  },
];
