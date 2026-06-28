/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Membership from './components/Membership';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Chatbot from './components/Chatbot';

export default function App() {
  return (
    <div className="min-h-screen bg-black text-white relative antialiased selection:bg-red-600 selection:text-white">
      {/* Background radial highlight */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(220,38,38,0.03)_0,transparent_100%)] pointer-events-none z-0" />

      {/* Main Structural Layout */}
      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Navigation header bar */}
        <Navbar />

        {/* Content sections */}
        <main className="flex-grow">
          {/* Home Section */}
          <Hero />

          {/* About Section */}
          <About />

          {/* Services Section */}
          <Services />

          {/* Membership Plans Section */}
          <Membership />

          {/* Gallery Section */}
          <Gallery />

          {/* Contact Section */}
          <Contact />
        </main>

        {/* Footer Section */}
        <Footer />

        {/* Floating Chatbot assistant Babalu AI */}
        <Chatbot />
      </div>
    </div>
  );
}
