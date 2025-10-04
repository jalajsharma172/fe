import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext-simple.jsx';
import { Link } from 'react-router-dom';

// --- Helper Components for UI ---
const MetaMaskIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.5 3.5L13.5 8.5L15 5L20.5 3.5Z"/>
    <path d="M3.5 3.5L10.4 8.6L9 5L3.5 3.5Z"/>
    <path d="M17.5 16L15.5 19.5L20 20.5L21 16.2L17.5 16Z"/>
    <path d="M3 16.2L4 20.5L8.5 19.5L6.5 16L3 16.2Z"/>
    <path d="M8.2 10.5L7 12.5L11.4 12.7L11.3 7.8L8.2 10.5Z"/>
    <path d="M15.8 10.5L12.7 7.7L12.6 12.7L17 12.5L15.8 10.5Z"/>
    <path d="M8.5 19.5L11.3 18.2L8.8 16.3L8.5 19.5Z"/>
    <path d="M12.7 18.2L15.5 19.5L15.2 16.3L12.7 18.2Z"/>
  </svg>
);

const WalletIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const AnimatedGrid = () => (
  <div className="absolute inset-0 opacity-20">
    <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10"></div>
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1),transparent_50%)]"></div>
  </div>
);

const LoadingSpinner = () => (
  <div className="w-5 h-5 border-2 border-gray-400 border-t-white rounded-full animate-spin"></div>
);

// --- Main AuthPage Component ---
function AuthPage() {
  const { walletAddress, isAuthenticated, isRegistered, connectMetaMask, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const from = location.state?.from?.pathname || (isRegistered ? '/dashboard' : '/registration');

  useEffect(() => {
    if (isAuthenticated && success) {
      setTimeout(() => {
        navigate(from, { replace: true });
      }, 1500);
    }
  }, [isAuthenticated, success, navigate, from]);

  const handleMetaMaskConnect = async () => {
    setIsLoading(true);
    setError('');
    
    try {
      await connectMetaMask();
      setSuccess(true);
    } catch (err) {
      setError(err.message || 'Failed to connect wallet');
    } finally {
      setIsLoading(false);
    }
  };

  if (success && isAuthenticated) {
    return (
      <div className="w-screen h-screen bg-black text-white flex items-center justify-center p-4 relative overflow-hidden">
        <AnimatedGrid />
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl w-full max-w-md p-8 relative z-10 text-center">
          <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-8 h-8 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold mb-2">Connected Successfully!</h2>
          <p className="text-gray-400 mb-4">Wallet connected to EchoNet</p>
          <p className="text-sm text-gray-500">Redirecting...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-screen h-screen bg-black text-white flex items-center justify-center p-4 relative overflow-hidden">
      <AnimatedGrid />
      
      {/* Back to home link */}
      <Link 
        to="/" 
        className="absolute top-6 left-6 text-white/80 hover:text-white transition-colors flex items-center gap-2 z-20"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Back to Home
      </Link>

      <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl w-full max-w-md p-8 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <WalletIcon />
          </div>
          <h1 className="text-3xl font-bold mb-2">Connect Wallet</h1>
          <p className="text-gray-400">Connect your MetaMask wallet to access EchoNet</p>
        </div>

        {/* Current wallet info if connected */}
        {walletAddress && (
          <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-4 mb-6">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 bg-green-400 rounded-full"></div>
              <div>
                <p className="text-sm text-green-400 font-medium">Wallet Connected</p>
                <p className="text-xs text-gray-400 font-mono">
                  {walletAddress.slice(0, 6)}...{walletAddress.slice(-4)}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Error message */}
        {error && (
          <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-4 mb-6">
            <p className="text-red-400 text-sm">{error}</p>
          </div>
        )}

        {/* Connect button */}
        <button
          onClick={handleMetaMaskConnect}
          disabled={isLoading}
          className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold py-4 px-6 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105"
        >
          {isLoading ? (
            <>
              <LoadingSpinner />
              <span>Connecting...</span>
            </>
          ) : (
            <>
              <MetaMaskIcon />
              <span>{walletAddress ? 'Switch Wallet' : 'Connect MetaMask'}</span>
            </>
          )}
        </button>

        {/* Disconnect button if connected */}
        {walletAddress && (
          <button
            onClick={logout}
            className="w-full mt-3 bg-white/10 text-white font-medium py-3 px-6 rounded-lg hover:bg-white/20 transition-all duration-300"
          >
            Disconnect Wallet
          </button>
        )}

        {/* Features */}
        <div className="mt-8 space-y-3">
          <h3 className="text-sm font-semibold text-gray-400 mb-4">Why connect your wallet?</h3>
          <div className="flex items-start gap-3">
            <div className="w-2 h-2 bg-blue-400 rounded-full mt-2"></div>
            <p className="text-sm text-gray-300">Earn $ECHO tokens by contributing sensor data</p>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-2 h-2 bg-purple-400 rounded-full mt-2"></div>
            <p className="text-sm text-gray-300">Access exclusive features and dashboard</p>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-2 h-2 bg-green-400 rounded-full mt-2"></div>
            <p className="text-sm text-gray-300">Trade and exchange tokens seamlessly</p>
          </div>
        </div>

        {/* Help text */}
        <div className="mt-8 text-center">
          <p className="text-xs text-gray-500">
            Don't have MetaMask? {' '}
            <a 
              href="https://metamask.io/download/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-blue-400 hover:text-blue-300 transition-colors"
            >
              Download here
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default AuthPage;
