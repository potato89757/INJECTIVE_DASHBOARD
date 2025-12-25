import { useState, useMemo } from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import ProjectCard from '../components/ProjectCard';
import Footer from '../components/Footer';
import { projects } from '../data/projects'; // 确保路径正确

export default function Dashboard() {
  const [activeCategory, setActiveCategory] = useState('All');
  const categories = ['All', 'DeFi', 'DEX', 'NFT', 'Infra'];

  const filteredProjects = useMemo(() => {
    return activeCategory === 'All' 
      ? projects 
      : projects.filter(p => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <div className="bg-tech-purple-base min-h-screen">
      <Header />
      <Hero />
      
      <main id="dashboard-start" className="max-w-7xl mx-auto px-6 py-20">
        <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
          <h2 className="text-3xl font-bold text-white tracking-tight">Ecosystem Apps</h2>
          
          {/* 筛选器 */}
          <div className="flex bg-white/5 p-1.5 rounded-2xl border border-white/10 backdrop-blur-md overflow-x-auto max-w-full">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2 rounded-xl text-sm font-bold transition-all whitespace-nowrap ${
                  activeCategory === cat 
                    ? 'bg-inj-primary text-white shadow-lg' 
                    : 'text-inj-muted hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <ProjectCard key={project.name} project={project} index={index} />
          ))}
        </div>
      </main>
      
      <Footer />
    </div>
  );
}