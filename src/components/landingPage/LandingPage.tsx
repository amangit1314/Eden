"use client";

import React, { useState, useEffect } from "react";
import {
  Github,
  Zap,
  Download,
  ArrowRight,
  Code,
  Brain,
  Eye,
  Star,
  Users,
  GitBranch,
} from "lucide-react";

import DiagramPreview from "./DiagramPreview";
import FeatureCard from "./FeatureCard";

import { spaceGrotesk } from "@/lib/fonts";
import CodeExample from "./CodeExample";

export default function EdenLandingPage() {
  const [email, setEmail] = useState("");
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Set fonts for headings and content
  useEffect(() => {
    if (typeof document !== "undefined") {
      document.body.classList.add("font-inter");
      // Add a global style tag for headings
      const style = document.createElement("style");
      style.innerHTML = `
            h1, h2, h3, h4, h5, h6, .font-heading {
                font-family: 'Space Grotesk', sans-serif !important;
            }
        `;
      style.setAttribute("id", "eden-font-heading-style");
      document.head.appendChild(style);
      return () => {
        document.body.classList.remove("font-inter");
        const existing = document.getElementById("eden-font-heading-style");
        if (existing) document.head.removeChild(existing);
      };
    }
  }, []);

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-900 via-purple-900/20 to-blue-900/30 text-white overflow-hidden">
      {/* Animated background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div
          className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "1s" }}
        ></div>
        <div
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-indigo-500/5 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "2s" }}
        ></div>
      </div>

      {/* Navigation */}
      <nav className="relative z-10 p-6 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-linear-to-br from-purple-500 to-blue-600 rounded-xl flex items-center justify-center">
              <Brain className="w-6 h-6 text-white" />
            </div>
            <span
              className={`${spaceGrotesk.className} text-2xl font-bold bg-linear-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent`}
            >
              Eden
            </span>
          </div>
          <div className="hidden md:flex items-center space-x-8">
            <a
              href="#features"
              className="text-gray-300 hover:text-white transition-colors"
            >
              Features
            </a>
            <a
              href="#demo"
              className="text-gray-300 hover:text-white transition-colors"
            >
              Demo
            </a>
            <a
              href="#pricing"
              className="text-gray-300 hover:text-white transition-colors"
            >
              Pricing
            </a>
            <button
              onClick={() => {
                window.location.href = "/dashboard";
              }}
              className="bg-linear-to-r from-purple-600 to-blue-600 px-6 py-2 rounded-full hover:shadow-lg hover:shadow-purple-500/25 transition-all duration-300 transform hover:scale-105"
            >
              Get Started
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 px-6 py-20">
        <div className="max-w-7xl mx-auto text-center">
          <div className="mb-8">
            <div className="inline-flex items-center space-x-2 bg-purple-600/20 border border-purple-500/30 rounded-full px-4 py-2 mb-6">
              <Star className="w-4 h-4 text-yellow-400" />
              <span className="text-sm text-purple-200">
                AI-Powered System Design
              </span>
            </div>
            <h1
              className={`${spaceGrotesk.className}  text-5xl md:text-7xl font-bold mb-6 leading-tight tracking-tight`}
            >
              Turn{" "}
              <span className="bg-linear-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
                Ideas
              </span>
              <br />
              Into{" "}
              <span className="bg-linear-to-r from-blue-400 via-cyan-400 to-green-400 bg-clip-text text-transparent">
                Architecture
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Give Eden a prompt or GitHub repo, and watch as it auto-generates
              stunning system design diagrams using AI. Perfect for interviews,
              documentation, and onboarding.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6 mb-12">
            <button className="group bg-linear-to-r from-purple-600 to-blue-600 px-8 py-4 rounded-full text-lg font-semibold hover:shadow-xl hover:shadow-purple-500/25 transition-all duration-300 transform hover:scale-105 flex items-center space-x-2">
              <Zap className="w-5 h-5" />
              <span>Try Eden Free</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="flex items-center space-x-2 px-8 py-4 border border-gray-600 rounded-full hover:bg-gray-800/50 transition-all duration-300">
              <Github className="w-5 h-5" />
              <span>View on GitHub</span>
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="text-3xl font-bold bg-linear-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                1000+
              </div>
              <div className="text-gray-400 text-sm">Diagrams Generated</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold bg-linear-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                50+
              </div>
              <div className="text-gray-400 text-sm">GitHub Repos Analyzed</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold bg-linear-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                95%
              </div>
              <div className="text-gray-400 text-sm">Accuracy Rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* Demo Section */}
      <section
        id="demo"
        className="relative z-10 px-6 py-20 bg-linear-to-r from-gray-900/50 to-gray-800/50 backdrop-blur-sm"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              See Eden in Action
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Watch how Eden transforms your inputs into professional system
              architecture diagrams in seconds
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-bold mb-6">
                Input Your Requirements
              </h3>
              <CodeExample />
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-6">
                Get Instant Architecture
              </h3>
              <DiagramPreview />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="relative z-10 px-6 py-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Powerful Features
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Everything you need to create, visualize, and share system
              architectures
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard
              icon={Brain}
              title="AI-Powered Generation"
              description="Convert natural language prompts into detailed system architecture diagrams using advanced AI models."
              gradient="from-purple-600/20 to-blue-600/20"
            />
            <FeatureCard
              icon={GitBranch}
              title="GitHub Integration"
              description="Analyze any GitHub repository and automatically generate architecture diagrams from your existing codebase."
              gradient="from-blue-600/20 to-cyan-600/20"
            />
            <FeatureCard
              icon={Download}
              title="Multiple Export Formats"
              description="Export your diagrams as PNG, SVG, PDF, or generate comprehensive Markdown documentation."
              gradient="from-cyan-600/20 to-green-600/20"
            />
            <FeatureCard
              icon={Code}
              title="Code Analysis"
              description="Deep AST parsing and dependency analysis to understand your application's true architecture."
              gradient="from-green-600/20 to-yellow-600/20"
            />
            <FeatureCard
              icon={Eye}
              title="Visual Customization"
              description="Choose from multiple diagram styles and themes. Perfect for presentations and documentation."
              gradient="from-yellow-600/20 to-orange-600/20"
            />
            <FeatureCard
              icon={Users}
              title="Team Collaboration"
              description="Share diagrams with your team, iterate on designs, and maintain architectural documentation."
              gradient="from-orange-600/20 to-red-600/20"
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 px-6 py-20 bg-linear-to-r from-purple-900/30 to-blue-900/30 backdrop-blur-sm">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Revolutionize Your
            <br />
            <span className="bg-linear-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              System Design Process?
            </span>
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Join thousands of developers and architects who are already using
            Eden to create better documentation and ace their system design
            interviews.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4 max-w-md mx-auto mb-8">
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-6 py-3 bg-gray-800/50 border border-gray-600 rounded-full focus:outline-none focus:border-purple-500 transition-colors"
            />
            <button className="whitespace-nowrap bg-linear-to-r from-purple-600 to-blue-600 px-8 py-3 rounded-full font-semibold hover:shadow-lg hover:shadow-purple-500/25 transition-all duration-300 transform hover:scale-105">
              Get Started
            </button>
          </div>

          <p className="text-sm text-gray-400">
            Free forever. No credit card required. Start creating in minutes.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 px-6 py-12 border-t border-gray-800/50">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center space-x-3 mb-4 md:mb-0">
              <div className="w-8 h-8 bg-linear-to-br from-purple-500 to-blue-600 rounded-lg flex items-center justify-center">
                <Brain className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold bg-linear-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                Eden
              </span>
            </div>
            <div className="flex items-center space-x-8 text-gray-400">
              <a href="#" className="hover:text-white transition-colors">
                Privacy
              </a>
              <a href="#" className="hover:text-white transition-colors">
                Terms
              </a>
              <a href="#" className="hover:text-white transition-colors">
                Support
              </a>
              <a
                href="#"
                className="hover:text-white transition-colors flex items-center space-x-2"
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
              </a>
            </div>
          </div>
          <div className="text-center text-gray-500 mt-8 pt-8 border-t border-gray-800/50">
            © 2025 Eden. Built with AI for the future of system design.
          </div>
        </div>
      </footer>
    </div>
  );
}
