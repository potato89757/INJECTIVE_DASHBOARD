import { motion } from 'framer-motion';
import { LayoutDashboard, Users, Database, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Footer from '../components/Footer';
// 1. 引入声音 Hook (确保文件路径正确)
import useClickSound from '../hooks/useSound'; 

const options = [
  {
    id: 'dashboard',
    title: 'Ecosystem Dashboard',
    desc: 'Explore the premier dApps on Injective',
    icon: LayoutDashboard,
    path: '/dashboard',
    color: 'from-violet-500 to-fuchsia-500'
  },
  {
    id: 'community',
    title: 'Community Connect',
    desc: 'Join the global ninja community',
    icon: Users,
    path: '/community',
    color: 'from-blue-500 to-cyan-500'
  },
  {
    id: 'data',
    title: 'Data Hub',
    desc: 'Verified contracts and on-chain data',
    icon: Database,
    path: '/data',
    color: 'from-emerald-500 to-teal-500'
  }
];

export default function Portal() {
  const navigate = useNavigate();
  // 2. 初始化声音
  const playClick = useClickSound();

  // 3. 处理点击：先播放声音，再跳转
  const handleNavigation = (path: string) => {
    playClick(); 
    navigate(path);
  };

  return (
    <div className="min-h-screen w-full flex flex-col bg-tech-purple-base relative overflow-hidden">
      
      {/* 动态背景光影 */}
      <div className="absolute w-[800px] h-[800px] bg-inj-primary/10 blur-[150px] rounded-full -top-1/4 -left-1/4 animate-pulse"></div>
      
      {/* 主体内容 */}
      <main className="flex-grow flex items-center justify-center w-full px-6 py-20 relative z-10">
        <div className="max-w-6xl w-full">
          <div className="text-center mb-16">
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col md:flex-row items-center justify-center gap-6 mb-4"
            >
              <img 
                src="/injective-logo.png" 
                alt="Injective Logo"
                className="w-16 h-16 md:w-20 md:h-20 drop-shadow-[0_0_25px_rgba(0,180,255,0.7)] animate-pulse mix-blend-screen"
                onError={(e) => { e.currentTarget.src = "https://cryptologos.cc/logos/injective-protocol-inj-logo.png" }}
              />
              
              <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tighter">
                INJECTIVE <span className="text-inj-primary">PORTAL</span>
              </h1>
            </motion.div>

            <p className="text-inj-muted text-xl uppercase tracking-[0.2em] opacity-80">Select your destination</p>
          </div>
        
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {options.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.1 }}
                // 4. 关键修改：这里要调用 handleNavigation 而不是 navigate
                onClick={() => handleNavigation(item.path)}
                className="group cursor-pointer"
              >
                <div className="h-full p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-inj-primary/50 transition-all duration-500 hover:-translate-y-2 relative overflow-hidden">
                  <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}></div>
                  
                  <item.icon size={48} className="text-inj-primary mb-6 group-hover:scale-110 transition-transform duration-500" />
                  <h3 className="text-2xl font-bold text-white mb-3">{item.title}</h3>
                  <p className="text-inj-muted mb-8 text-sm leading-relaxed">{item.desc}</p>
                  
                  <div className="flex items-center text-inj-primary font-bold gap-2 group-hover:gap-4 transition-all">
                    ENTER <ArrowRight size={18} />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </main>
      
      {/* 页脚 */}
      <Footer />
    </div>
  );
}