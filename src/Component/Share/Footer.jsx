import { useState } from "react";
import { Link } from "react-router";
import {
  FiFacebook,
  FiInstagram,
  FiTwitter,
  FiArrowRight,
  FiCheck,
} from "react-icons/fi";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const CURRENT_YEAR = new Date().getFullYear();

const Footer = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="bg-slate-950 text-slate-100 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-5 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <Link to="/" className="text-3xl font-black tracking-tight">
              Nexora<span className="text-indigo-400">.</span>
            </Link>

            <p className="text-slate-400 mt-4 leading-relaxed text-sm">
              Your destination for curated products powered by DummyJSON, Redux
              state management, and shadcn UI.
            </p>

            <div className="flex gap-3 mt-6">
              <a
                href="#facebook"
                aria-label="Facebook"
                className="p-2.5 rounded-lg bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              >
                <FiFacebook className="h-4 w-4" />
              </a>
              <a
                href="#instagram"
                aria-label="Instagram"
                className="p-2.5 rounded-lg bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              >
                <FiInstagram className="h-4 w-4" />
              </a>
              <a
                href="#twitter"
                aria-label="Twitter"
                className="p-2.5 rounded-lg bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              >
                <FiTwitter className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-base mb-5 text-white">
              Quick Links
            </h3>
            <ul className="space-y-3 text-slate-400 text-sm">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/shop" className="hover:text-white transition-colors">
                  Shop
                </Link>
              </li>
              <li>
                <Link
                  to="/categories"
                  className="hover:text-white transition-colors"
                >
                  Categories
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="hover:text-white transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="hover:text-white transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Account & Dashboard */}
          <div>
            <h3 className="font-semibold text-base mb-5 text-white">
              Account & Admin
            </h3>
            <ul className="space-y-3 text-slate-400 text-sm">
              <li>
                <Link
                  to="/auth/login"
                  className="hover:text-white transition-colors"
                >
                  Sign In
                </Link>
              </li>
              <li>
                <Link
                  to="/auth/register"
                  className="hover:text-white transition-colors"
                >
                  Create Account
                </Link>
              </li>
              <li>
                <Link
                  to="/dashboard"
                  className="hover:text-white transition-colors"
                >
                  Dashboard Overview
                </Link>
              </li>
              <li>
                <Link
                  to="/dashboard/products"
                  className="hover:text-white transition-colors"
                >
                  Manage Products
                </Link>
              </li>
              <li>
                <Link to="/cart" className="hover:text-white transition-colors">
                  Shopping Cart
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-semibold text-base mb-5 text-white">
              Stay Connected
            </h3>

            <p className="text-slate-400 text-sm leading-relaxed">
              Subscribe to receive updates, special offers, and new catalog
              drops.
            </p>

            <form onSubmit={handleSubscribe} className="flex gap-2 mt-4">
              <Input
                type="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setSubscribed(false);
                }}
                placeholder="Your email address"
                className="bg-slate-900 border-slate-800 text-white placeholder:text-slate-500"
              />

              <Button type="submit" size="icon" aria-label="Subscribe">
                {subscribed ? (
                  <FiCheck className="h-4 w-4" />
                ) : (
                  <FiArrowRight className="h-4 w-4" />
                )}
              </Button>
            </form>
            {subscribed && (
              <p className="text-xs text-emerald-400 mt-2">
                Subscribed! Thank you for joining Nexora.
              </p>
            )}
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-slate-800 mt-12 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500 text-sm">
          <p>© {CURRENT_YEAR} Nexora. All rights reserved.</p>
          <p>Built with React, Redux Toolkit, shadcn/ui & DummyJSON API.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
