import { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { Loader2 } from 'lucide-react';

interface PriceData {
  time: string;
  price: number;
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-inj-card p-3 rounded-lg border border-white/10 shadow-lg text-white text-sm font-mono">
        <p className="text-inj-muted text-xs mb-1">{label}</p>
        <p className="text-inj-primary font-bold">{`INJ Price: $${payload[0].value.toFixed(4)}`}</p>
      </div>
    );
  }
  return null;
};

export default function INJPriceChart() {
  const [data, setData] = useState<PriceData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchINJPrice = async () => {
      try {
        setLoading(true);
        // 从 CoinGecko 获取过去 7 天的 INJ 价格数据
        const response = await fetch(
          'https://api.coingecko.com/api/v3/coins/injective-protocol/market_chart?vs_currency=usd&days=7&interval=daily'
        );
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const jsonData = await response.json();
        
        // 格式化数据以适应 Recharts
        const formattedData: PriceData[] = jsonData.prices.map((item: [number, number]) => ({
          time: new Date(item[0]).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
          price: item[1],
        }));
        setData(formattedData);
        setError(null);
      } catch (e: any) {
        console.error("Failed to fetch INJ price data:", e);
        setError("Failed to load INJ price data. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchINJPrice();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64 text-inj-muted">
        <Loader2 className="animate-spin mr-2" size={20} /> Loading INJ Price...
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-64 text-red-500 border border-red-500/20 bg-red-500/5 rounded-lg p-4">
        Error: {error}
      </div>
    );
  }

  return (
    <div className="h-80 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
          <XAxis dataKey="time" tick={{ fill: '#9CA3AF', fontSize: 12 }} axisLine={false} tickLine={false} />
          <YAxis 
            domain={['dataMin - 0.5', 'dataMax + 0.5']} // 确保图表Y轴有足够空间
            tickFormatter={(value) => `$${value.toFixed(2)}`} 
            tick={{ fill: '#9CA3AF', fontSize: 12 }} 
            axisLine={false} 
            tickLine={false} 
            width={80} // 确保Y轴标签不会被截断
          />
          <Tooltip content={<CustomTooltip />} />
          <Line 
            type="monotone" 
            dataKey="price" 
            stroke="#a78bfa" // Injective 紫色
            strokeWidth={3}
            dot={false} // 不显示点
            activeDot={{ r: 6, fill: '#00F2FF', stroke: '#a78bfa', strokeWidth: 2 }} // 悬停时的活跃点
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}