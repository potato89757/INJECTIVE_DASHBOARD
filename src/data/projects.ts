import type { Project } from '../types';

export const projects: Project[] = [
  // DeFi
  { 
    name: 'Helix', 
    category: 'DeFi',
    desc: '专注于加密货币的现货和衍生品交易', 
    lastUpdate: '2025 DEC 20', 
    xLink: 'https://x.com/HelixMarkets', 
    webLink: 'https://helixapp.com/', 
    status: 'Active',
    defillamaSlug: 'helix' // 新增
  },
  { 
    name: 'Dojo Swap', 
    category: 'AMM DEX', 
    desc: 'Providing efficient trading and liquidity mining', 
    webLink: 'https://dojo.trading/', 
    status: 'Halted', 
    tvl: '460,573', 
    lastUpdate: '-',
    defillamaSlug: 'dojo-swap' // 新增
  },
  { 
    name: 'Mito Finance', 
    category: 'DeFi', 
    desc: 'Trading Vault + Launchpad, 社群投票、白名单机制', 
    xLink: 'https://x.com/https://x.com/MitoFinance', 
    webLink: 'https://mito.fi/', 
    lastUpdate: '2024 DEC 18', 
    mainnet: '2024 FEB 20', 
    status: 'Active',
    defillamaSlug: 'mito-finance' 
  },
  { 
    name: 'Injex Finance', 
    category: 'DeFi', 
    desc: '交易聚合器，最佳路径优化交易价格、提升交易效率', 
    xLink: 'https://x.com/Injex_fi', 
    webLink: 'https://app.injex.fi/', 
    lastUpdate: '2025 NOV 1', 
    mainnet: '2024 JUN 7', 
    status: 'Active',
    defillamaSlug: 'injex-finance'
  },
  { 
    name: 'Astroport', 
    category: 'DEX', 
    desc: 'Cosmos生态知名DEX，类似Uniswap', 
    xLink: 'https://x.com/astroport_fi', 
    webLink: 'https://app.astroport.fi', 
    lastUpdate: '2025 DEC 20', 
    mainnet: '2023 MAR 9', 
    status: 'Active',
    defillamaSlug: 'astroport' // 新增
  },
  { 
    name: 'Black Panther', 
    category: 'DEX', 
    desc: 'AI 策略协议，多协议流动性策略', 
    xLink: 'https://x.com/BlackPanther_Fi', 
    webLink: 'https://blackpanther.fi/', 
    lastUpdate: '2025 JUN 19', 
    mainnet: '2023 SEPT 27', 
    status: 'Active',
    defillamaSlug: 'black-panther' // 新增
  },
  { 
    name: 'Hydro Protocol', 
    category: 'DeFi', 
    desc: 'Injective生态原生LST', 
    xLink: 'https://x.com/hydro_fi', 
    webLink: 'https://app.hydroprotocol.finance/', 
    lastUpdate: '2025 DEC 22', 
    mainnet: '2024 JAN 31', 
    status: 'Active',
    defillamaSlug: 'hydro' // 新增
  },
  { 
    name: 'Neptune Finance', 
    category: 'DeFi', 
    desc: 'Injective生态原生P2P借贷协议', 
    xLink: 'https://x.com/neptune_finance', 
    webLink: 'https://nept.finance/', 
    lastUpdate: '2025 DEC 16', 
    mainnet: '2024 JAN 23', 
    status: 'Active',
    defillamaSlug: 'neptune-finance' // 新增
  },
  
  // NFT (NFT 项目通常没有 TVL，或者计算方式不同)
  { name: 'Talis Protocol', category: 'NFT', desc: 'Injective首个NFT市场与Launchpad', xLink: 'https://x.com/ProtocolTalis', webLink: 'https://injective.talis.art/', lastUpdate: '2025 DEC 6', mainnet: '2023 JUNE 18', status: 'Active' },
  
  // Wallet
  { name: 'Ninji Wallet', category: 'Infra', desc: 'Injective原生钱包，极速体验', xLink: 'https://x.com/ninjiwallet', webLink: 'https://ninji.xyz/#download', lastUpdate: '2024 DEC 27', status: 'Active' },
  
  // Tools
  { name: 'Token Station', category: 'Infra', desc: 'Injective上轻松发币的工具', xLink: 'https://x.com/TokenStationApp', webLink: 'https://www.tokenstation.app/', lastUpdate: '2024 JUN 14', mainnet: '2023 MAR 18', status: 'Active' },
];