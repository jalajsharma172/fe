import React from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/landingPage/navbar/Navbar.jsx";

function AboutUs() {
  return (
    <div className="w-screen min-h-screen bg-black text-white relative overflow-hidden">
      <Navbar />
      
      {/* Background gradients */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-purple-900/20 to-black z-0"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/50 z-10"></div>

      <div className="relative z-20 pt-24 pb-12 px-6 md:px-16">
        <div className="max-w-7xl mx-auto">
          {/* Hero Section */}
          <div className="text-center mb-20">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold mb-8 leading-tight">
              About <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">EchoNet</span>
            </h1>

            <p className="text-xl md:text-2xl text-gray-300 leading-relaxed max-w-4xl mx-auto">
              We're building the future of decentralized data — where IoT devices around the world
              generate valuable insights, validators ensure trustless verification,
              and contributors earn rewards for powering a global data economy.
            </p>
          </div>

          {/* Vision, Mission, Values */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
            <div className="bg-gradient-to-br from-blue-900/30 to-blue-800/20 backdrop-blur-md rounded-2xl p-8 border border-blue-500/20 hover:border-blue-400/40 transition-all duration-300">
              <div className="w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold mb-4 text-blue-400">Our Vision</h2>
              <p className="text-gray-300 leading-relaxed">
                To create a world where data is open, community-driven, and free
                from centralized control — empowering individuals and organizations to
                make smarter decisions.
              </p>
            </div>

            <div className="bg-gradient-to-br from-purple-900/30 to-purple-800/20 backdrop-blur-md rounded-2xl p-8 border border-purple-500/20 hover:border-purple-400/40 transition-all duration-300">
              <div className="w-16 h-16 bg-purple-500/20 rounded-full flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold mb-4 text-purple-400">How It Works</h2>
              <p className="text-gray-300 leading-relaxed">
                Devices mine real-time data, independent agents verify its
                integrity, and verified contributors receive token rewards they
                can convert to USDC or reinvest in the ecosystem.
              </p>
            </div>

            <div className="bg-gradient-to-br from-pink-900/30 to-orange-800/20 backdrop-blur-md rounded-2xl p-8 border border-pink-500/20 hover:border-pink-400/40 transition-all duration-300">
              <div className="w-16 h-16 bg-pink-500/20 rounded-full flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-pink-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold mb-4 text-pink-400">Our Mission</h2>
              <p className="text-gray-300 leading-relaxed">
                To build a self-sustaining decentralized data cloud that rewards
                contributors, benefits businesses, and powers smarter AI
                predictions for everyone.
              </p>
            </div>
          </div>

          {/* CTA Section */}
          <div className="bg-gradient-to-r from-blue-900/30 to-purple-900/30 backdrop-blur-lg rounded-2xl p-12 border border-white/20 text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Join the Revolution?
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Start earning rewards today by contributing to the world's most advanced 
              decentralized sensor network.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/auth"
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold py-4 px-8 rounded-full hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105"
              >
                Get Started
              </Link>
              <Link
                to="/heatmap"
                className="bg-white/10 backdrop-blur-sm text-white font-semibold py-4 px-8 rounded-full border border-white/20 hover:bg-white/20 transition-all duration-300"
              >
                View Network
              </Link>
            </div>
          </div>

          {/* Contact Section */}
          <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/10">
            <h3 className="text-2xl font-bold mb-6 text-center">
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                Get in Touch
              </span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div>
                <div className="text-2xl mb-2">📧</div>
                <p className="text-blue-300">support@echonet.ac.in</p>
              </div>
              <div>
                <div className="text-2xl mb-2">📞</div>
                <p className="text-blue-300">+91 7878156840</p>
              </div>
              <div>
                <div className="text-2xl mb-2">📍</div>
                <p className="text-blue-300">Jalandhar, Punjab, India</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AboutUs;