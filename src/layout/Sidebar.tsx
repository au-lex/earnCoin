import React from 'react';
import { 
  Home, 
  Film, 
  Tv, 
  Radio, 
  Grid3X3, 
  Bookmark, 
  Link, 
  Coins, 
  TrendingUp, 
  Trophy, 
  FileText, 
  Clock, 
  Newspaper,
  ChevronDown 
} from 'lucide-react';

interface MenuItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  count?: number;
  hasDropdown?: boolean;
  isActive?: boolean;
}

const Sidebar: React.FC = () => {
  const menuItems: MenuItem[] = [
    {
      id: 'home',
      label: 'Home',
      icon: <Home size={20} />,
      isActive: true
    },
    {
      id: 'movies',
      label: 'Movies',
      icon: <Film size={20} />,
      count: 25947
    },
    {
      id: 'tv-series',
      label: 'TV Series',
      icon: <Tv size={20} />,
      count: 7208
    },
    {
      id: 'online-tv',
      label: 'Online TV',
      icon: <Radio size={20} />
    },
    {
      id: 'categories',
      label: 'Categories',
      icon: <Grid3X3 size={20} />,
      hasDropdown: true
    },
    {
      id: 'watchlist',
      label: 'Watchlist',
      icon: <Bookmark size={20} />,
      count: 36
    },
    {
      id: 'affiliate',
      label: 'Affiliate',
      icon: <Link size={20} />
    },
    {
      id: 'token',
      label: 'Token',
      icon: <Coins size={20} />
    },
    {
      id: 'invest',
      label: 'Invest',
      icon: <TrendingUp size={20} />
    },
    {
      id: 'weekly-race',
      label: 'Weekly Race',
      icon: <Trophy size={20} />
    },
    {
      id: 'pages',
      label: 'Pages',
      icon: <FileText size={20} />,
      hasDropdown: true
    },
    {
      id: 'early-access',
      label: 'Early Access',
      icon: <Clock size={20} />
    },
    {
      id: 'news',
      label: 'News',
      icon: <Newspaper size={20} />
    }
  ];

  const renderMenuItem = (item: MenuItem) => (
    <li key={item.id} className="mb-2">
      <div className={`
        flex items-center justify-between px-3 py-2 rounded-full cursor-pointer transition-all duration-200
        ${item.isActive 
          ? 'bg-red-500/10 text-red-500 border border-red-500/20' 
          : 'text-gray-300 hover:bg-gray-800/50 hover:text-white'
        }
      `}>
        <div className="flex items-center space-x-3">
          <span className={item.isActive ? 'text-red-500' : 'text-gray-400'}>
            {item.icon}
          </span>
          <span className="text-sm font-medium">{item.label}</span>
        </div>
        
        <div className="flex items-center space-x-2">
          {item.count && (
            <span className="text-xs text-gray-500 font-sec bg-black/30 px-2 py-1 rounded-full">
              {item.count.toLocaleString()}
            </span>
          )}
          {item.hasDropdown && (
            <ChevronDown size={14} className="text-gray-500" />
          )}
        </div>
      </div>
    </li>
  );

  return (
    <section className="bg-[#141414] h-screen fixed w-[20%] border-r border-r-[#333] overflow-y-auto">
      {/* Header */}
      <div className="p-4 border-b border-b-[#333]  h-[5rem]">
        <h1 className="text-2xl font-bold font-pri">
          <span className="text-white">EarN</span>
          <span className="text-red-500">Coin</span>
        </h1>
      </div>

      {/* Navigation Menu */}
      <nav className="p-4 font-pri">
        <ul className="space-y-1">
          {menuItems.map(renderMenuItem)}
        </ul>
      </nav>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-[#141414] to-transparent pointer-events-none" />
    </section>
  );
};

export default Sidebar;