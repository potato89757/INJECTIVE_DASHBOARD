import { useState } from 'react';
import { Database, Search, ExternalLink, Activity, BarChart3 } from 'lucide-react';
import Footer from '../components/Footer';
import Header from '../components/Header';
import INJPriceChart from '../components/INJPriceChart';
import { getLogoUrl } from '../utils/imageHelpers';

export default function DataHub() {
  const [query, setQuery] = useState('');

  // 模拟 Explorer 的搜索逻辑
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    
    // 默认跳转到官方 Explorer 的搜索地址
    // 如果输入的是 inj 开头的，跳转到地址页；如果是哈希，跳转到交易页
    const searchUrl = `https://injscan.com/search/${query.trim()}`;
    window.open(searchUrl, '_blank');
  };

  const explorerLinks = [
    { name: 'Official Explorer', url: 'https://injscan.com/', desc: 'Transactions, Addresses, and Blocks.' },
    { name: 'Mintscan', url: 'https://www.mintscan.io/injective', desc: 'Governance, APR, and Validator data.' },
    { name: 'DeFiLlama', url: 'https://defillama.com/chain/Injective', desc: 'TVL, Volume, and Fees analytics.' },
    { name: 'Blockscout', url: 'https://blockscout.injective.network/', desc: 'EVM-compatible smart contract data.' },
  ];

  return (
    <div className="min-h-screen bg-tech-purple-base pt-16">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <Header />
        
        {/* 1. 标题区域 */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-white mb-4 flex items-center gap-3">
            <Database className="text-inj-primary" /> Data Hub
          </h1>
          <p className="text-inj-muted">Real-time Injective market performance and on-chain terminal.</p>
        </div>

        {/* 2. INJ 价格图表 (大图) */}
        <div className="glass-card p-8 mb-8 rounded-3xl border border-white/5">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <BarChart3 size={20} className="text-inj-primary" /> INJ Market Performance (7D)
            </h2>
            <div className="text-xs text-inj-muted bg-white/5 px-3 py-1 rounded-full border border-white/10">
              Live from CoinGecko
            </div>
          </div>
          <INJPriceChart />
        </div>

        {/* 3. Injective Explorer 搜索终端 */}
        <div className="glass-card p-10 mb-8 rounded-3xl border-2 border-inj-primary/20 bg-gradient-to-br from-inj-card to-inj-dark">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold text-white mb-2">Explorer Terminal</h2>
            <p className="text-inj-muted text-sm mb-8">Search for Transactions, Addresses, Blocks, and Smart Contracts on Injective.</p>
            
            <form onSubmit={handleSearch} className="relative group">
              <input 
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search inj1..., Tx Hash, or Block Height"
                className="w-full bg-black/40 border-2 border-white/10 rounded-2xl py-5 pl-6 pr-32 text-white text-lg focus:outline-none focus:border-inj-primary transition-all shadow-[0_0_30px_rgba(0,0,0,0.3)]"
              />
              <button 
                type="submit"
                className="absolute right-3 top-3 bottom-3 bg-inj-primary hover:bg-inj-primary/80 text-white px-6 rounded-xl font-bold transition-all flex items-center gap-2"
              >
                <Search size={18} /> <span className="hidden sm:inline">Search</span>
              </button>
            </form>

            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <span className="text-xs text-gray-500 uppercase tracking-widest">Quick Access:</span>
              {explorerLinks.map(link => (
                <a 
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  className="text-xs text-inj-primary hover:underline flex items-center gap-1"
                >
                  <img 
                    src={getLogoUrl(link.url)} 
                    alt={`${link.name} logo`} 
                    className="w-4 h-4 rounded-sm bg-white/10 p-0.5"
                  />
                  {link.name} <ExternalLink size={10} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* 4. 详细数据平台卡片网格 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {explorerLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.url} 
              target="_blank" 
              className="glass-card p-6 rounded-2xl border border-white/5 hover:border-inj-primary/50 transition-all group flex flex-col h-full"
            >
              <div className="mb-4 w-10 h-10 rounded-xl bg-inj-primary/10 flex items-center justify-center text-inj-primary group-hover:scale-110 transition-transform overflow-hidden">
                <img 
                  src={getLogoUrl(link.url)} 
                  alt={`${link.name} logo`} 
                  className="w-full h-full object-contain"
                  onError={(e) => { e.currentTarget.style.display = 'none'; }}
                />
                {!getLogoUrl(link.url) && <Activity size={20} />}
              </div>
              <h3 className="text-lg font-bold text-white mb-2">{link.name}</h3>
              <p className="text-xs text-inj-muted leading-relaxed flex-grow">{link.desc}</p>
              <div className="mt-4 text-inj-primary text-xs font-bold flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                OPEN PLATFORM <ExternalLink size={12} />
              </div>
            </a>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
}
