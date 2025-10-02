"use client";

import { motion } from "framer-motion";
import ScrollReveal from "@/components/scroll-reveal";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <motion.nav
        className="border-b border-border bg-card/50 backdrop-blur-sm"
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <motion.div
              className="flex items-center"
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h1 className="font-serif text-2xl font-bold text-foreground">
                Ins-Trader
              </h1>
            </motion.div>
            <motion.div
              className="hidden md:block"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <div className="ml-10 flex items-baseline space-x-4">
                <a
                  href="#features"
                  className="font-sans text-foreground hover:text-primary px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  Features
                </a>
                <a
                  href="#pricing"
                  className="font-sans text-muted-foreground hover:text-foreground px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  Pricing
                </a>
                <a
                  href="#about"
                  className="font-sans text-muted-foreground hover:text-foreground px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  About
                </a>
              </div>
            </motion.div>
            <motion.div
              className="flex items-center space-x-4"
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <motion.button
                className="font-sans bg-secondary text-secondary-foreground hover:bg-secondary/80 px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Sign In
              </motion.button>
              <motion.button
                className="font-sans bg-primary text-primary-foreground hover:bg-primary/90 px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Get Started
              </motion.button>
            </motion.div>
          </div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          {/* Hero Headline */}
          <ScrollReveal delay={0.2}>
            <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 leading-tight">
              Trade Smarter with
              <span className="text-primary block mt-2">
                Intelligent Insights
              </span>
            </h1>
          </ScrollReveal>

          {/* Hero Subheadline */}
          <ScrollReveal delay={0.4}>
            <p className="font-sans text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
              Discover Ins-Trader – a platform designed for smarter, data-driven
              trading. Powered by advanced analytics and real-time market
              intelligence.
            </p>
          </ScrollReveal>

          {/* CTA Buttons */}
          <ScrollReveal delay={0.6}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
              <motion.button
                className="font-sans bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-4 rounded-lg text-lg font-semibold transition-all shadow-lg"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                Start Trading Now
              </motion.button>
              <motion.button
                className="font-sans border border-border text-foreground hover:bg-secondary px-8 py-4 rounded-lg text-lg font-medium transition-colors"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Watch Demo
              </motion.button>
            </div>
          </ScrollReveal>

          {/* Feature Cards */}
          <div id="features" className="grid md:grid-cols-3 gap-8 mt-20">
            <ScrollReveal delay={0.1}>
              <motion.div
                className="bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-shadow"
                whileHover={{ y: -5, scale: 1.02 }}
                transition={{ duration: 0.2 }}
              >
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 mx-auto">
                  <svg
                    className="w-6 h-6 text-primary"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                    />
                  </svg>
                </div>
                <h3 className="font-serif text-xl font-semibold text-foreground mb-2">
                  Real-Time Analytics
                </h3>
                <p className="font-sans text-muted-foreground">
                  Get instant market insights with our advanced analytics engine
                  powered by machine learning.
                </p>
              </motion.div>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <motion.div
                className="bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-shadow"
                whileHover={{ y: -5, scale: 1.02 }}
                transition={{ duration: 0.2 }}
              >
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 mx-auto">
                  <svg
                    className="w-6 h-6 text-primary"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 10V3L4 14h7v7l9-11h-7z"
                    />
                  </svg>
                </div>
                <h3 className="font-serif text-xl font-semibold text-foreground mb-2">
                  Lightning Fast
                </h3>
                <p className="font-sans text-muted-foreground">
                  Execute trades in milliseconds with our optimized
                  infrastructure and low-latency connections.
                </p>
              </motion.div>
            </ScrollReveal>

            <ScrollReveal delay={0.3}>
              <motion.div
                className="bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-shadow"
                whileHover={{ y: -5, scale: 1.02 }}
                transition={{ duration: 0.2 }}
              >
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 mx-auto">
                  <svg
                    className="w-6 h-6 text-primary"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                    />
                  </svg>
                </div>
                <h3 className="font-serif text-xl font-semibold text-foreground mb-2">
                  Secure & Reliable
                </h3>
                <p className="font-sans text-muted-foreground">
                  Bank-level security with 99.9% uptime guarantee. Your
                  investments are protected 24/7.
                </p>
              </motion.div>
            </ScrollReveal>
          </div>

          {/* Stats Section */}
          <ScrollReveal delay={0.2}>
            <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8">
              <motion.div
                className="text-center"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.2 }}
              >
                <div className="font-serif text-3xl md:text-4xl font-bold text-primary mb-2">
                  $2.5B+
                </div>
                <div className="font-sans text-sm text-muted-foreground">
                  Trading Volume
                </div>
              </motion.div>
              <motion.div
                className="text-center"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.2 }}
              >
                <div className="font-serif text-3xl md:text-4xl font-bold text-primary mb-2">
                  150K+
                </div>
                <div className="font-sans text-sm text-muted-foreground">
                  Active Traders
                </div>
              </motion.div>
              <motion.div
                className="text-center"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.2 }}
              >
                <div className="font-serif text-3xl md:text-4xl font-bold text-primary mb-2">
                  99.9%
                </div>
                <div className="font-sans text-sm text-muted-foreground">
                  Uptime
                </div>
              </motion.div>
              <motion.div
                className="text-center"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.2 }}
              >
                <div className="font-serif text-3xl md:text-4xl font-bold text-primary mb-2">
                  24/7
                </div>
                <div className="font-sans text-sm text-muted-foreground">
                  Support
                </div>
              </motion.div>
            </div>
          </ScrollReveal>
        </div>
      </main>

      {/* Footer */}
      <ScrollReveal>
        <footer className="border-t border-border bg-card/30 mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="text-center">
              <p className="font-sans text-muted-foreground text-sm">
                © 2024 Ins-Trader. All rights reserved. Built with Next.js and
                Tailwind CSS.
              </p>
            </div>
          </div>
        </footer>
      </ScrollReveal>
    </div>
  );
}
