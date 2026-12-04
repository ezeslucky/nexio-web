"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Github, Linkedin, Send, CheckCircle2 } from "lucide-react";
import NexioLogo from "./NexioLogo";
import { Reveal3D } from "./Motion3D";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) return;
    setSubscribed(true);
    setTimeout(() => {
      setEmail("");
    }, 3000);
  };

  return (
    <footer id="footer" className="bg-gradient-to-b from-[#fffaf5] to-[#ffedd5] border-t border-orange-200/80 pt-16 pb-12 text-xs text-[#57534e] overflow-hidden">
      <div className="strand-container">
        <Reveal3D>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-14 border-b border-orange-200/80">
          {/* Brand Info & Newsletter (Col 1-2) */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="inline-block">
              <NexioLogo size="md" />
            </Link>

            <p className="text-xs text-[#57534e] max-w-sm leading-relaxed">
              Nexio is a local-first system architecture studio and spatial knowledge workspace. One infinite canvas for system specifications, diagrams, and deterministic automation.
            </p>

            {/* System Status Pill */}
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-white border border-orange-200 text-[11px] font-mono text-[#57534e] shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              <span>All systems operational</span>
              <span className="text-orange-300">·</span>
              <span className="text-emerald-600 font-medium">99.98% Uptime</span>
            </div>

            {/* Newsletter Subscription */}
            <div className="pt-2">
              <div className="text-xs font-medium text-[#1c1917] mb-1.5">
                Technical releases &amp; RFC updates
              </div>
              {subscribed ? (
                <div className="p-2.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center gap-2 text-xs font-mono">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Subscribed to releases.</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex gap-2 max-w-sm">
                  <input
                    type="email"
                    id="newsletter-email"
                    name="email"
                    aria-label="Developer email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="architect@domain.com"
                    required
                    className="flex-1 px-3 py-1.5 rounded-lg bg-white border border-orange-200 text-xs text-[#1c1917] placeholder-[#a8a29e] focus:outline-none focus:border-orange-400 font-mono"
                  />
                  <button
                    type="submit"
                    className="px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-orange-500 to-amber-500 text-white hover:from-orange-600 hover:to-amber-600 font-medium font-mono text-xs transition-colors flex items-center gap-1.5 shadow-sm"
                  >
                    <span>Subscribe</span>
                    <Send className="w-3 h-3" />
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Column: Product */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#1c1917]">
              Product
            </h4>
            <ul className="space-y-2">
              <li>
                <Link href="#canvas" className="hover:text-orange-600 transition-colors">
                  Infinite Canvas
                </Link>
              </li>
              <li>
                <Link href="#workflows" className="hover:text-orange-600 transition-colors">
                  AI Workflow Studio
                </Link>
              </li>
              <li>
                <Link href="#ai" className="hover:text-orange-600 transition-colors">
                  Workspace AI Copilot
                </Link>
              </li>
              <li>
                <Link href="#connected" className="hover:text-orange-600 transition-colors">
                  Relational Databases
                </Link>
              </li>
              <li>
                <Link href="/diagram-studio" className="text-orange-600 hover:text-orange-700 transition-colors flex items-center gap-1.5 font-medium">
                  <span>AI Diagram Studio</span>
                  <span className="text-[9px] font-mono px-1 py-0.2 rounded bg-orange-500/15 text-orange-700">NEW</span>
                </Link>
              </li>
              <li>
                <Link href="/logging-sentinel" className="text-amber-700 hover:text-amber-800 transition-colors flex items-center gap-1.5 font-medium">
                  <span>AI Logging Sentinel</span>
                  <span className="text-[9px] font-mono px-1 py-0.2 rounded bg-amber-500/15 text-amber-700">NEW</span>
                </Link>
              </li>
              <li>
                <Link href="#templates" className="hover:text-orange-600 transition-colors">
                  Slide Canvases
                </Link>
              </li>
            </ul>
          </div>

          {/* Column: Developers & Resources */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#1c1917]">
              Developers
            </h4>
            <ul className="space-y-2">
              <li>
                <Link href="/docs" className="hover:text-orange-600 transition-colors">
                  Documentation &amp; SDK
                </Link>
              </li>
              <li>
                <a
                  href="https://github.com/ezeslucky/nexio"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-orange-600 transition-colors"
                >
                  GitHub Repository
                </a>
              </li>
              <li>
                <Link href="/docs#docker" className="hover:text-orange-600 transition-colors">
                  Docker Deployment
                </Link>
              </li>
              <li>
                <Link href="/docs#plugins" className="hover:text-orange-600 transition-colors">
                  Plugin Architecture
                </Link>
              </li>
              <li>
                <Link href="/docs#local-first" className="hover:text-orange-600 transition-colors">
                  Local CRDT Sync
                </Link>
              </li>
            </ul>
          </div>

          {/* Column: Company & Legal */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#1c1917]">
              Company
            </h4>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="hover:text-orange-600 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/security" className="hover:text-orange-600 transition-colors">
                  Security &amp; Privacy
                </Link>
              </li>
              <li>
                <a
                  href="https://github.com/ezeslucky/nexio/blob/main/LICENSE"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-orange-600 transition-colors"
                >
                  Apache 2.0 License
                </a>
              </li>
              <li>
                <Link href="/terms" className="hover:text-orange-600 transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-orange-600 transition-colors">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>
        </Reveal3D>

        {/* Bottom Copyright & Socials */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#78716c]">
          <div>
            © 2026 Nexio Inc. All rights reserved. Open source under Apache 2.0.
          </div>

          <div className="flex items-center gap-4 text-[#57534e]">
            <a
              href="https://github.com/ezeslucky/nexio"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-orange-600 transition-colors"
              aria-label="GitHub"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href="https://x.com/ezeslucky"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-orange-600 transition-colors"
              aria-label="X (formerly Twitter)"
            >
              <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
            <a
              href="https://www.linkedin.com/in/ezeslucky"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-orange-600 transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
