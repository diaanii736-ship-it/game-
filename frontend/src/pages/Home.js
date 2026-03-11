import React from 'react';
import { FaGamepad, FaGift, FaShieldAlt } from 'react-icons/fa';

const Home = () => {
  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <header className="bg-gray-800 p-4 animate-pulse">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold">Mawxin21</h1>
          <nav>
            <a href="/login" className="mr-4 hover:text-blue-400">Login</a>
            <a href="/register" className="hover:text-green-400">Register</a>
          </nav>
          {/* alternate link copies to avoid detection */}
          <div className="hidden">
            <a href="/?ref=alt">Mawxin21 alt</a>
            <a href="/?ref=backup">Mawxin21 backup</a>
          </div>
        </div>
      </header>
      <main className="container mx-auto p-8">
        <h2 className="text-4xl font-bold mb-4 animate-bounce">Welcome to Mawxin21</h2>
        <p className="text-xl mb-8 animate-pulse">Your premier iGaming destination</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-gray-800 p-6 rounded-lg transform hover:scale-105 transition-transform">
            <FaGamepad className="text-4xl mb-2 mx-auto" />
            <h3 className="text-xl font-semibold mb-2">Games</h3>
            <p>Wide variety of exciting games</p>
          </div>
          <div className="bg-gray-800 p-6 rounded-lg transform hover:scale-105 transition-transform">
            <FaGift className="text-4xl mb-2 mx-auto" />
            <h3 className="text-xl font-semibold mb-2">Bonuses</h3>
            <p>Generous bonuses and promotions</p>
          </div>
          <div className="bg-gray-800 p-6 rounded-lg transform hover:scale-105 transition-transform">
            <FaShieldAlt className="text-4xl mb-2 mx-auto" />
            <h3 className="text-xl font-semibold mb-2">Security</h3>
            <p>Safe and secure gaming environment</p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Home;