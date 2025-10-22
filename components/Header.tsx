
import React from 'react';
import { LogoIcon } from './icons';
import logo from './image/logo.png';

const Header: React.FC = () => {
  return (
    <header className="bg-symbiotic-gray-800/50 backdrop-blur-sm sticky top-0 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-3">
            <img src={logo} alt="Symbiotic Logo" className="h-8 w-8" />
            {/* <LogoIcon className="h-8 w-8 text-symbiotic-green" /> */}
            <h1 className="text-xl font-bold text-symbiotic-green tracking-wider">
              Symbiotic Restaking Challenge
            </h1>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
