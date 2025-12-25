import { motion, AnimatePresence } from 'framer-motion';
import { X, Loader2, Wallet } from 'lucide-react';
import { useState } from 'react';

interface WalletModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConnect: (address: string) => void;
}

const wallets = [
  { name: 'Keplr', icon: 'https://assets-global.website-files.com/63eb7ddf41cf5b1c8fdfbc74/63eb7ddf41cf5b426adfbc98_keplr-logo.svg', color: 'bg-blue-500/10 border-blue-500/20' },
  { name: 'MetaMask', icon: 'https://upload.wikimedia.org/wikipedia/commons/3/36/MetaMask_Fox.svg', color: 'bg-orange-500/10 border-orange-500/20' },
  { name: 'Ninji', icon: 'https://raw.githubusercontent.com/cosmos/chain-registry/master/injective/images/ninji.png', color: 'bg-gray-500/10 border-gray-500/20' },
  { name: 'Leap', icon: 'https://assets.leapwallet.io/logos/leap-cosmos-logo.svg', color: 'bg-green-500/10 border-green-500/20' },
];

export default function WalletModal({ isOpen, onClose, onConnect }: WalletModalProps) {
  const [connecting, setConnecting] = useState<string | null>(null);

  const handleConnect = (walletName: string) => {
    setConnecting(walletName);
    
    // 模拟连接过程 (2秒后成功)
    setTimeout(() => {
      // 生成一个假的 Injective 地址
      const mockAddress = `inj1${Math.random().toString(36).substring(2, 6)}...${Math.random().toString(36).substring(2, 6)}`;
      onConnect(mockAddress);
      setConnecting(null);
      onClose();
    }, 1500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* 背景遮罩 */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
          />

          {/* 弹窗主体 */}
          <div className="fixed inset-0 flex items-center justify-center z-[70] pointer-events-none">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-[#0E0E14] border border-white/10 w-full max-w-md p-6 rounded-3xl shadow-[0_0_50px_rgba(0,242,255,0.15)] pointer-events-auto relative overflow-hidden"
            >
              {/* 顶部装饰光 */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-1 bg-inj-primary shadow-[0_0_20px_#00F2FF]"></div>

              {/* 标题栏 */}
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                  <Wallet className="text-inj-primary" size={20} /> Connect Wallet
                </h2>
                <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
                  <X size={20} />
                </button>
              </div>

              {/* 钱包列表 */}
              <div className="space-y-3">
                {wallets.map((wallet) => (
                  <button
                    key={wallet.name}
                    disabled={!!connecting}
                    onClick={() => handleConnect(wallet.name)}
                    className={`w-full flex items-center justify-between p-4 rounded-xl border transition-all duration-300 group ${wallet.color} hover:bg-white/5 hover:border-inj-primary/50`}
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-black/40 p-2 flex items-center justify-center">
                        {/* 这里的图片如果有加载失败，你可以换成 fallback */}
                        <img src={wallet.icon} alt={wallet.name} className="w-full h-full object-contain" />
                      </div>
                      <span className="font-bold text-white text-lg">{wallet.name}</span>
                    </div>

                    {connecting === wallet.name ? (
                      <Loader2 className="animate-spin text-inj-primary" />
                    ) : (
                      <div className="w-2 h-2 rounded-full bg-white/20 group-hover:bg-inj-primary transition-colors shadow-[0_0_10px_transparent] group-hover:shadow-[0_0_10px_#00F2FF]"></div>
                    )}
                  </button>
                ))}
              </div>

              <p className="mt-6 text-center text-xs text-gray-500">
                By connecting, you agree to the <span className="text-inj-primary underline cursor-pointer">Terms of Service</span>
              </p>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
