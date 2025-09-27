import React, { useState } from 'react';
import { BookOpenIcon, UsersIcon, SparklesIcon, ArrowRightIcon } from '@heroicons/react/24/outline';
import config from '../constants.js';

const LandingPage = ({ onLogin, onSignup }) => {
  const [isLoginView, setIsLoginView] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleAuthAction = (e) => {
    e.preventDefault();
    if (isLoginView) {
      onLogin(email, password);
    } else {
      onSignup(name, email, password);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <header className="relative">
        <div className="absolute inset-0">
          <img className="h-full w-full object-cover" src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=2960&auto=format&fit=crop" alt="Assortment of healthy food" />
          <div className="absolute inset-0 bg-gray-900 bg-opacity-60"></div>
        </div>
        <div className="relative max-w-7xl mx-auto py-24 px-4 sm:py-32 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">FlavorFinds</h1>
          <p className="mt-6 text-xl text-indigo-100 max-w-3xl">Discover, create, and share delicious recipes from around the world. Your next favorite meal is just a click away.</p>
        </div>
      </header>

      <main>
        <div className="bg-gray-50">
          <div className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
              <div className="flex">
                <BookOpenIcon className="h-8 w-8 text-indigo-600 mr-4 flex-shrink-0" />
                <div>
                  <h3 className="text-lg font-medium">Vast Recipe Collection</h3>
                  <p className="mt-2 text-base text-gray-500">Explore thousands of recipes for any occasion, diet, or skill level.</p>
                </div>
              </div>
              <div className="flex">
                <UsersIcon className="h-8 w-8 text-indigo-600 mr-4 flex-shrink-0" />
                <div>
                  <h3 className="text-lg font-medium">Community of Chefs</h3>
                  <p className="mt-2 text-base text-gray-500">Join a passionate community of food lovers and share your culinary creations.</p>
                </div>
              </div>
              <div className="flex">
                <SparklesIcon className="h-8 w-8 text-indigo-600 mr-4 flex-shrink-0" />
                <div>
                  <h3 className="text-lg font-medium">Easy to Use</h3>
                  <p className="mt-2 text-base text-gray-500">Our clean and simple interface makes finding and creating recipes a breeze.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div id="auth-section" className="bg-white py-16 sm:py-24">
            <div className="max-w-md mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-3xl font-extrabold text-center text-gray-900 mb-2">{isLoginView ? 'Welcome Back' : 'Create an Account'}</h2>
                <p className="text-center text-gray-500 mb-8">Or <button onClick={() => onLogin('chef@manifest.build', 'password')} className="font-medium text-indigo-600 hover:text-indigo-500">try the demo</button>.</p>
                <form onSubmit={handleAuthAction} className="space-y-6">
                    {!isLoginView && (
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-gray-700">Name</label>
                            <div className="mt-1">
                                <input id="name" name="name" type="text" required value={name} onChange={(e) => setName(e.target.value)} className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
                            </div>
                        </div>
                    )}
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email address</label>
                        <div className="mt-1">
                            <input id="email" name="email" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
                        </div>
                    </div>
                    <div>
                        <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password</label>
                        <div className="mt-1">
                            <input id="password" name="password" type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
                        </div>
                    </div>
                    <div>
                        <button type="submit" className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
                            {isLoginView ? 'Sign in' : 'Sign up'}
                            <ArrowRightIcon className="ml-2 h-5 w-5" />
                        </button>
                    </div>
                </form>
                <p className="mt-6 text-center text-sm text-gray-500">
                    {isLoginView ? "Don't have an account?" : "Already have an account?"}
                    <button onClick={() => setIsLoginView(!isLoginView)} className="ml-1 font-medium text-indigo-600 hover:text-indigo-500">
                        {isLoginView ? 'Sign up' : 'Sign in'}
                    </button>
                </p>
            </div>
        </div>

        <footer className="bg-gray-800 text-white py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p>&copy; 2024 FlavorFinds. All rights reserved.</p>
            <a href={`${config.BACKEND_URL}/admin`} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-indigo-400 hover:text-indigo-300">Admin Panel</a>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default LandingPage;
