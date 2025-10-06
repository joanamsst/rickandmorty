import React from 'react';
import { User, Tv, MapPin, Heart } from 'lucide-react';
import { TABS } from '../../utils/constants';

const Navigation = ({ activeTab, onTabChange, favoritesCount }) => {
  const tabs = [
    { id: TABS.CHARACTERS, label: 'Characters', icon: User },
    { id: TABS.EPISODES, label: 'Episodes', icon: Tv },
    { id: TABS.LOCATIONS, label: 'Locations', icon: MapPin },
    { id: TABS.FAVORITES, label: `Favorites (${favoritesCount})`, icon: Heart },
  ];

  return (
    <nav className="bg-custom-green/40 backdrop-blur-sm shadow-xl sticky top-0 z-40 border-t-2 border-b-2 border-white -mt-[52px]">
      <div className="container mx-auto px-4">
        <div className="flex overflow-x-auto">
          {tabs.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => onTabChange(id)}
              className={`flex items-center gap-2 px-6 py-3 font-bold transition-all whitespace-nowrap ${
                activeTab === id
                  ? 'text-white border-b-2 border-white'
                  : 'text-gray-200 hover:text-white hover:bg-white/10'
              }`}
            >
              <Icon className="w-5 h-5" />
              {label}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navigation;