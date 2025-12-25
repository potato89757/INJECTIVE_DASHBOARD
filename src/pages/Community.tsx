import { ExternalLink, ShieldCheck } from 'lucide-react';
import Footer from '../components/Footer';
import Header from '../components/Header';

const communityLinks = [

  { name: 'Injective Hub Stake', url: 'https://injhub.com/stake', category: 'Finance', desc: 'Official staking portal', image: '/images/injective-logo.png' },
  { name: 'Injective Hub X', url: 'https://x.com/Injective_Hub', category: 'Official X', desc: 'Updates from Hub', image: '/images/injective-logo.png' },
  { name: 'Injective Labs CN', url: 'https://x.com/InjectiveLabsCN', category: 'Global', desc: 'Official Chinese Twitter', image: 'images/injectivecn.jpg' },
  { name: 'Quants X', url: 'https://x.com/InjectiveQuants', category: 'Ecosystem', desc: 'NFT & Community', image: '/images/C1 Quant PP.png' },
  { name: 'Injective Intern', url: 'https://x.com/INJIntern_TH', category: 'Ambassador', desc: 'Community Updates', image: '/images/intern.jpg' },
];

export default function Community() {
  return (
    <div className="min-h-screen bg-tech-purple-base pt-20">
      <Header />
      <div className="max-w-4xl mx-auto px-6 py-20">
        <h1 className="text-4xl font-bold text-white mb-10 flex items-center gap-4">
          <ShieldCheck className="text-inj-primary" /> Verified Links
        </h1>
        
        <div className="space-y-4">
          {communityLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.url} 
              target="_blank" 
              className="flex items-center justify-between p-5 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-all group"
            >
              {/* 左侧区域：图片 + 文字 */}
              <div className="flex items-center gap-5">
                {/* 照片容器 */}
                <div className="w-16 h-16 shrink-0 overflow-hidden rounded-xl border border-white/10 bg-white/5">
                  <img
                    src={link.image} 
                    alt={link.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    
                    onError={(e) => { e.currentTarget.src = "https://cryptologos.cc/logos/injective-protocol-inj-logo.png" }}
                  />
                </div>

                
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold text-inj-primary uppercase tracking-widest mb-1">
                    {link.category}
                  </span>
                  <h3 className="text-xl font-bold text-white">
                    {link.name}
                  </h3>
                  <p className="text-sm text-inj-muted mt-1">
                    {link.desc}
                  </p>
                </div>
              </div>

             
              <div className="w-12 h-12 rounded-full bg-inj-primary/10 flex items-center justify-center text-inj-primary group-hover:bg-inj-primary group-hover:text-white transition-all shrink-0">
                <ExternalLink size={20} />
              </div>
            </a>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
}
