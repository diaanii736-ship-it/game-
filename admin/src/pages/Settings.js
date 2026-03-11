import React from 'react';

const Settings = () => {
  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <header className="bg-gray-800 p-4">
        <div className="container mx-auto">
          <h1 className="text-2xl font-bold">Settings</h1>
        </div>
      </header>
      <main className="container mx-auto p-8">
        <h2 className="text-3xl font-bold mb-6">System Settings</h2>
        <div className="bg-gray-800 p-6 rounded-lg">
          <p>System settings and configuration will be implemented here.</p>
        </div>
      </main>
    </div>
  );
};

export default Settings;