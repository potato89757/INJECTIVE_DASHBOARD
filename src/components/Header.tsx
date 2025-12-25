import { Link, useLocation } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';

export default function Header() {
  const location = useLocation();
  
  // 判断当前是不是在主入口 Portal 页
  const isPortal = location.pathname === '/';

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-inj-dark/50 backdrop-blur-xl border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        
        <div className="flex items-center gap-4">
          {/* 如果不是主入口，就显示返回按钮 */}
          {!isPortal && (
            <Link 
              to="/" 
              className="flex items-center gap-1 text-xs font-bold text-inj-primary hover:text-white transition-colors group"
            >
              <ChevronLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
              BACK TO PORTAL
            </Link>
          )}
          
          <div className="h-4 w-[1px] bg-white/10 mx-2 hidden md:block"></div>
          
          {/* Logo 部分 */}
          <Link to="/" className="flex items-center gap-2 group">
             <span className="text-white font-black tracking-tighter text-lg">
              INJECTIVE<span className="text-inj-primary">.</span>
            </span>
          </Link>
        </div>

        {/* 右侧导航 */}
        <nav className="flex items-center gap-6">
          <Link to="/dashboard" className={`text-[10px] font-bold uppercase tracking-widest ${location.pathname === '/dashboard' ? 'text-inj-primary' : 'text-inj-muted'}`}>Dashboard</Link>
          <Link to="/community" className={`text-[10px] font-bold uppercase tracking-widest ${location.pathname === '/community' ? 'text-inj-primary' : 'text-inj-muted'}`}>Community</Link>
          <Link to="/data" className={`text-[10px] font-bold uppercase tracking-widest ${location.pathname === '/data' ? 'text-inj-primary' : 'text-inj-muted'}`}>Data Hub</Link>
        </nav>
      </div>
    </header>
  );
}
