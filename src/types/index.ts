export type Category = 'All' | 'DeFi' | 'NFT' | 'Wallet' | 'Tools';

export interface Project {
  name: string;
  category: string;
  desc: string;
  xLink?: string;
  webLink?: string;
  lastPostDate?: string;
  lastUpdate?: string;
  mainnet?: string;
  tvl?: string; // 这是原本手动填写的 TVL，作为备用
  status?: 'Active' | 'Halted';
  defillamaSlug?: string; // [新增] 用来去 DeFiLlama 查数据的暗号
}