import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Globe, Twitter, LayoutGrid, Loader2 } from 'lucide-react';
import type { Project } from '../types';
import { getLogoUrl, getTimeAgo } from '../utils/imageHelpers';

interface ProjectCardProps {
  project: Project;
  index: number;
}

// 辅助函数：把长数字变成好看的格式 (e.g. 1500000 -> 1.5M)
const formatTVL = (value: number) => {
  if (value >= 1000000000) {
    return `$${(value / 1000000000).toFixed(2)}B`;
  }
  if (value >= 1000000) {
    return `$${(value / 1000000).toFixed(2)}M`;
  }
  if (value >= 1000) {
    return `$${(value / 1000).toFixed(0)}k`;
  }
  return `$${value.toFixed(0)}`;
};

export default function ProjectCard({ project, index }: ProjectCardProps) {
  const [tvl, setTvl] = useState<string | null>(project.tvl || null);
  const [isLoadingTvl, setIsLoadingTvl] = useState(false);

  useEffect(() => {
    // 如果有 DeFiLlama ID，就去抓取数据
    if (project.defillamaSlug) {
      setIsLoadingTvl(true);
      fetch(`https://api.llama.fi/tvl/${project.defillamaSlug}`)
        .then((res) => res.json())
        .then((data) => {
          // data 就是纯数字，比如 533016
          setTvl(formatTVL(Number(data)));
        })
        .catch((err) => {
          console.error("Failed to fetch TVL", err);
          // 如果失败了，就保持原样（显示手动填写的 tvl 或 null）
        })
        .finally(() => {
          setIsLoadingTvl(false);
        });
    }
  }, [project.defillamaSlug]);



  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="glass-card group relative p-6 rounded-3xl hover:border-inj-primary/50 transition-all duration-500 hover:-translate-y-2 flex flex-col"
    >
      {/* 内容布局保持之前的逻辑，但使用 rounded-full 和更柔和的颜色 */}
      <div className="flex items-center gap-4 mb-6">
        <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 p-2 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-500">
           <img src={getLogoUrl(project.webLink)} className="w-full h-full object-contain" />
        </div>
        <div>
          <div className="text-[10px] font-bold text-inj-primary uppercase tracking-widest mb-1">{project.category}</div>
          <h3 className="text-xl font-bold text-white">{project.name}</h3>
        </div>
      </div>

      <p className="text-sm text-inj-muted leading-relaxed mb-6 line-clamp-2">
        {project.desc}
      </p>

      {/* 数据区域 */}
      <div className="mt-auto space-y-4">
        <div className="flex justify-between items-end border-t border-white/5 pt-4">
          <div>
            <div className="text-[10px] text-gray-500 uppercase mb-1">Live TVL</div>
            <div className="text-lg font-mono text-white">{isLoadingTvl ? "..." : (tvl ?? "N/A")}</div>
          </div>
          <div className="text-right">
            <div className="text-[10px] text-gray-500 uppercase mb-1">Last Update</div>
            <div className="text-sm font-medium text-inj-primary">
  
            {project.lastPostDate 
            ? getTimeAgo(project.lastPostDate) 
            : (project.lastUpdate || "-")
  }
</div>
          </div>
        </div>

        <a 
          href={project.webLink} 
          target="_blank"
          className="w-full py-3 bg-white/5 group-hover:bg-inj-primary text-white text-center rounded-xl font-bold transition-all duration-300 block"
        >
          View Project
        </a>
      </div>
    </motion.div>
  );
}