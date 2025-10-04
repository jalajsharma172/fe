import React, { useEffect, useState } from 'react';
import Orb from '../../BitsUi/Orb';
import { Link } from 'react-router-dom';
import ShinyText from '../../BitsUi/ShinyText.jsx';
import { useAuth } from '../../context/AuthContext-simple.jsx';

function LandingPage() {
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
            {/* Animated background */}
            <div className='absolute inset-0 z-0'>
                <div className='absolute inset-0 bg-gradient-to-br from-blue-900/20 via-purple-900/20 to-black'></div>
                <div 
                    className="absolute inset-0 bg-gradient-to-t from-transparent via-blue-500/5 to-transparent"
                    style={{ transform: `translateY(${scrollY * 0.5}px)` }}
                ></div>
            </div>

            {/* Orb Background */}
            <div className='absolute inset-0 z-10 flex items-center justify-center'>
                <Orb
                    hoverIntensity={0.5}
                    rotateOnHover={true}
                    hue={0}
                    forceHoverState={false}
                />
            </div>

            {/* Main Content */}
            <div className='relative z-20 flex flex-col items-center text-center space-y-8 px-4 max-w-6xl mx-auto'>
                {/* Hero Text */}
                <div className="space-y-4">
                    <ShinyText
                        text="Map Your World in Sound"
                        disabled={false}
                        speed={3}
                        className='text-4xl md:text-6xl lg:text-7xl font-bold'
                    />

                    <ShinyText
                        text="Get Rewarded."
                        disabled={false}
                        speed={3}
                        className='text-4xl md:text-6xl lg:text-7xl font-bold'
                    />
                </div>

                {/* Subtitle */}
                <p className='text-lg md:text-xl lg:text-2xl text-white/90 max-w-4xl leading-relaxed'>
                    Deploy a sensor, join the EchoNet DePIN on Solana, and start earning $ECHO 
                    by contributing to a global soundscape map powered by decentralized technology.
                </p>

                {/* Stats */}
                <div className="flex flex-wrap justify-center gap-8 py-4">
                    <div className="text-center">
                        <div className="text-2xl md:text-3xl font-bold text-blue-400">10K+</div>
                        <div className="text-sm text-white/70">Active Sensors</div>
                    </div>
                    <div className="text-center">
                        <div className="text-2xl md:text-3xl font-bold text-purple-400">50M+</div>
                        <div className="text-sm text-white/70">Data Points</div>
                    </div>
                    <div className="text-center">
                        <div className="text-2xl md:text-3xl font-bold text-green-400">$2M+</div>
                        <div className="text-sm text-white/70">Rewards Distributed</div>
                    </div>
                </div>

                {/* CTA Buttons */}
                <div className='flex flex-col sm:flex-row items-center gap-4 pt-6'>
                    <Link
                        to={getStartedLink()}
                        className="group relative bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold py-4 px-8 rounded-full hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
                    >
                        <span className="relative z-10">
                            {isAuthenticated ? (isRegistered ? 'Go to Dashboard' : 'Complete Registration') : 'Get Started'}
                        </span>
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full blur opacity-0 group-hover:opacity-50 transition-opacity duration-300"></div>
                    </Link>
                    
                    <Link
                        to="/about"
                        className='bg-white/10 backdrop-blur-sm text-white font-semibold py-4 px-8 rounded-full border border-white/20 hover:bg-white/20 hover:border-white/40 transition-all duration-300 transform hover:scale-105'
                    >
                        Learn More
                    </Link>
                </div>

                {/* Scroll indicator */}
                <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
                    <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
                        <div className="w-1 h-3 bg-white/50 rounded-full mt-2 animate-pulse"></div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default LandingPage;