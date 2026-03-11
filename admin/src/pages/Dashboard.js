import React from 'react';

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <header className="bg-gray-800 p-4">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold">Mawxin21 Admin Panel</h1>
          <nav>
            <a href="/users" className="mr-4">Users</a>
            <a href="/games" className="mr-4">Games</a>
            <a href="/payments" className="mr-4">Payments</a>
            <a href="/settings">Settings</a>
          </nav>
        </div>
      </header>
      <main className="container mx-auto p-8">
        <h2 className="text-3xl font-bold mb-6">Admin Dashboard</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="bg-gray-800 p-6 rounded-lg">
            <h3 className="text-xl font-semibold mb-2">Total Users</h3>
            <p className="text-2xl">0</p>
          </div>
          <div className="bg-gray-800 p-6 rounded-lg">
            <h3 className="text-xl font-semibold mb-2">Active Games</h3>
            <p className="text-2xl">0</p>
          </div>
          <div className="bg-gray-800 p-6 rounded-lg">
            <h3 className="text-xl font-semibold mb-2">Total Deposits</h3>
            <p className="text-2xl">$0</p>
          </div>
          <div className="bg-gray-800 p-6 rounded-lg">
            <h3 className="text-xl font-semibold mb-2">Total Withdrawals</h3>
            <p className="text-2xl">$0</p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;