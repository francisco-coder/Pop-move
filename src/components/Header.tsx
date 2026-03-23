import React from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  balance: string;
  onMenuClick?: () => void;
  onCloseClick?: () => void;
  showClose?: boolean;
}

export const Header: React.FC<HeaderProps> = ({ balance, onMenuClick, onCloseClick, showClose }) => {
  return (
    <div className="fixed top-0 left-0 right-0 p-4 flex items-center justify-between z-50 pointer-events-none">
      <div className="pointer-events-auto">
        <button 
          onClick={onMenuClick}
          className="p-2 bg-white/80 backdrop-blur-sm rounded-lg shadow-sm"
        >
          <Menu className="w-6 h-6 text-[#00E676]" />
        </button>
      </div>

      <div className="flex flex-col items-center pointer-events-auto">
        <div className="flex flex-col items-center">
          <div className="bg-[#00E676] px-3 py-1 rounded-full shadow-md mb-1">
            <span className="text-white font-black text-xs tracking-tighter">POP</span>
            <span className="text-white font-bold text-[10px] block -mt-1">MOVE</span>
          </div>
          <div className="bg-white/80 backdrop-blur-sm px-4 py-1 rounded-full shadow-sm">
            <span className="text-zinc-900 font-bold text-lg">R$ {balance}</span>
          </div>
        </div>
      </div>

      <div className="pointer-events-auto">
        {showClose ? (
          <button 
            onClick={onCloseClick}
            className="p-2 bg-white/80 backdrop-blur-sm rounded-lg shadow-sm"
          >
            <X className="w-6 h-6 text-[#00E676]" />
          </button>
        ) : (
          <div className="w-10" />
        )}
      </div>
    </div>
  );
};
