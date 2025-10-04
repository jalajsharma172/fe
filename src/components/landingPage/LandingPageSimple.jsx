import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext-simple.jsx';

function LandingPageSimple() {
    const { isAuthenticated, isRegistered } = useAuth();
    const [scrollY, setScrollY] = useState(0);

    useEffect(() => {
        const handleScroll = () => setScrollY(window.scrollY);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const getStartedLink = () => {
        if (isAuthenticated && isRegistered) {
            return "/dashboard";
        } else if (isAuthenticated && !isRegistered) {
            return "/registration";
        } else {
            return "/auth";
        }
    };

    return (
        <div className='relative w-screen h-screen bg-gradient-to-br from-black via-gray-900 to-black flex items-center justify-center overflow-hidden'>
            {/* Simple animated background */}
            <div className='absolute inset-0 z-0'>
                <div className='absolute top-1/4 left-1/4 w-64 h-64 bg-blue-500 rounded-full opacity-20 animate-pulse'></div>
                <div className='absolute bottom-1/4 right-1/4 w-48 h-48 bg-purple-500 rounded-full opacity-30 animate-bounce'></div>
            </div>

            {/* Content */}
            <div className='relative z-10 text-center px-6 max-w-4xl mx-auto'>
                <div className='mb-8'>
                    <h1 className='text-white text-5xl md:text-7xl font-bold leading-tight mb-6'>
                        <span className='bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent'>
                            EchoNet
                        </span>
                    </h1>
                    <h2 className='text-gray-300 text-xl md:text-2xl font-medium mb-4'>
                        Map Your World in Sound. Get Rewarded.
                    </h2>
                    <p className='text-gray-400 text-lg max-w-2xl mx-auto'>
                        Join the decentralized network of sound mapping devices. Contribute environmental data and earn rewards while helping build a comprehensive acoustic map of our world.
                    </p>
                </div>

                <div className='flex flex-col sm:flex-row gap-4 justify-center items-center'>
                    <Link
                        to={getStartedLink()}
                        className='px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg'
                    >
                        Get Started
                    </Link>
                    <Link
                        to="/about"
                        className='px-8 py-4 border border-gray-600 text-gray-300 font-semibold rounded-lg hover:border-white hover:text-white transition-all duration-300'
                    >
                        Learn More
                    </Link>
                </div>

                {/* Features preview */}
                <div className='mt-16 grid grid-cols-1 md:grid-cols-3 gap-8'>
                    <div className='text-center'>
                        <div className='w-16 h-16 bg-blue-500 rounded-full mx-auto mb-4 flex items-center justify-center'>
                            <svg className='w-8 h-8 text-white' fill='currentColor' viewBox='0 0 20 20'>
                                <path d='M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z' />
                            </svg>
                        </div>
                        <h3 className='text-white text-xl font-semibold mb-2'>Real-time Monitoring</h3>
                        <p className='text-gray-400'>Track environmental sound data in real-time across the globe</p>
                    </div>
                    <div className='text-center'>
                        <div className='w-16 h-16 bg-purple-500 rounded-full mx-auto mb-4 flex items-center justify-center'>
                            <svg className='w-8 h-8 text-white' fill='currentColor' viewBox='0 0 20 20'>
                                <path d='M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z' />
                            </svg>
                        </div>
                        <h3 className='text-white text-xl font-semibold mb-2'>Earn Rewards</h3>
                        <p className='text-gray-400'>Get paid for contributing valuable environmental data</p>
                    </div>
                    <div className='text-center'>
                        <div className='w-16 h-16 bg-green-500 rounded-full mx-auto mb-4 flex items-center justify-center'>
                            <svg className='w-8 h-8 text-white' fill='currentColor' viewBox='0 0 20 20'>
                                <path d='M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3z' />
                            </svg>
                        </div>
                        <h3 className='text-white text-xl font-semibold mb-2'>Community Driven</h3>
                        <p className='text-gray-400'>Join a global network of environmental contributors</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default LandingPageSimple;