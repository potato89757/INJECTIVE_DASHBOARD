import { LayoutGrid, Coins, Layers, Wallet, Wrench } from 'lucide-react';
import type { Category } from '../types';

interface FilterBarProps {
  currentFilter: Category;
  onFilterChange: (filter: Category) => void;
}

export default function FilterBar({ currentFilter, onFilterChange }: FilterBarProps) {
  const filters = [
    { label: 'All', icon: LayoutGrid },
    { label: 'DeFi', icon: Coins },
    { label: 'NFT', icon: Layers }, 
    { label: 'Wallet', icon: Wallet },
    { label: 'Tools', icon: Wrench },
  ];

  return (
    <div className="flex flex-wrap justify-center gap-4 mb-12">
      {filters.map((item) => (
        <button
          key={item.label}
          onClick={() => onFilterChange(item.label as Category)}
          className={`flex items-center gap-2 px-6 py-2 rounded-full border transition-all duration-300 ${
            currentFilter === item.label
              ? 'bg-inj-primary/10 border-inj-primary text-inj-primary shadow-[0_0_15px_rgba(0,242,255,0.3)]'
              : 'bg-inj-card border-white/5 text-inj-muted hover:border-white/20 hover:text-white'
          }`}
        >
          <item.icon size={16} />
          {item.label}
        </button>
      ))}
    </div>
  );
}
