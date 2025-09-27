import React, { useState, useEffect } from 'react';
import Manifest from '@mnfst/sdk';
import LandingPage from './screens/LandingPage';
import DashboardPage from './screens/DashboardPage';
import './index.css';
import { testBackendConnection, createManifestWithLogging } from './services/apiService.js';

function App() {
  const [user, setUser] = useState(null);
  const [backendConnected, setBackendConnected] = useState(false);
  const [connectionStatus, setConnectionStatus] = useState('Testing...');
  const [recipes, setRecipes] = useState([]);
  const [currentScreen, setCurrentScreen] = useState('landing');
  const manifest = createManifestWithLogging('603ffe9b-8f8a-45be-be55-a746ad6ce230');

  useEffect(() => {
    // Check if a user session exists on initial load
    manifest.from('User').me()
      .then(currentUser => {
        if (currentUser) {
          setUser(currentUser);
          setCurrentScreen('dashboard');
        }
      })
      .catch(() => {
        setUser(null);
        setCurrentScreen('landing');
      });
  }, [])

  useEffect(() => {
    // Enhanced backend connection test with detailed logging
    const testConnection = async () => {
      console.log('🚀 [APP] Starting enhanced backend connection test...');
      console.log('🔍 [APP] Backend URL:', 'https://no-code-app-603ffe9b-8f8a-45be-be55-a746ad6ce230-generated-apps-234234-234.us-central1.run.app');
      console.log('🔍 [APP] App ID:', '603ffe9b-8f8a-45be-be55-a746ad6ce230');

      setConnectionStatus('Testing connection...');

      const result = await testBackendConnection(3);
      setBackendConnected(result.success);

      if (result.success) {
        console.log('✅ [APP] Backend connection successful - proceeding with app initialization');
        setConnectionStatus('Connected');

        // Test Manifest SDK connection
        console.log('🔍 [APP] Testing Manifest SDK connection...');
        try {
          const manifest = createManifestWithLogging('603ffe9b-8f8a-45be-be55-a746ad6ce230');
          console.log('✅ [APP] Manifest SDK initialized successfully');
        } catch (error) {
          console.error('❌ [APP] Manifest SDK initialization failed:', error);
          setConnectionStatus('SDK Error');
        }
      } else {
        console.error('❌ [APP] Backend connection failed - app may not work properly');
        console.error('❌ [APP] Connection error:', result.error);
        setConnectionStatus('Connection Failed');
      }
    };

    testConnection();
  }, []);;

  const handleLogin = async (email, password) => {
    try {
      await manifest.login(email, password);
      const currentUser = await manifest.from('User').me();
      setUser(currentUser);
      setCurrentScreen('dashboard');
    } catch (error) {
      console.error('Login failed:', error);
      alert('Login failed. Please check your credentials.');
    }
  };

  const handleLogout = async () => {
    await manifest.logout();
    setUser(null);
    setRecipes([]);
    setCurrentScreen('landing');
  };

  const handleSignup = async (name, email, password) => {
    try {
      await manifest.from('User').signup({ name, email, password });
      // Automatically log in the user after signup
      await handleLogin(email, password);
    } catch (error) {
      console.error('Signup failed:', error);
      alert('Signup failed. The email might already be in use.');
    }
  }

  const loadRecipes = async () => {
    try {
      const response = await manifest.from('Recipe').find({
        include: ['author'], // Eager load the author relationship
        sort: { createdAt: 'desc' }
      });
      setRecipes(response.data);
    } catch (error) {
      console.error('Failed to load recipes:', error);
    }
  };

  const createRecipe = async (recipeData) => {
    try {
      const newRecipe = await manifest.from('Recipe').create(recipeData);
      // Reload recipes to include the new one
      await loadRecipes();
    } catch (error) {
      console.error('Failed to create recipe:', error);
    }
  };

  return (
    <div className="antialiased font-sans bg-gray-50 text-gray-900">
      {currentScreen === 'landing' ? (
        <LandingPage onLogin={handleLogin} onSignup={handleSignup} />
      ) : (
        <DashboardPage
          user={user}
          recipes={recipes}
          onLogout={handleLogout}
          onLoadRecipes={loadRecipes}
          onCreateRecipe={createRecipe}
        />
      )}
    </div>
  );
}

export default App;
