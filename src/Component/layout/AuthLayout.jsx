import { Link, Outlet } from "react-router";
import { FiArrowLeft, FiShield, FiShoppingBag, FiTrendingUp } from "react-icons/fi";
import { Badge } from "@/components/ui/badge";

const CURRENT_YEAR = new Date().getFullYear();

const AuthLayout = () => {
  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-background">
      {/* Left Brand Showcase */}
      <div className="hidden lg:flex flex-col justify-between bg-slate-950 text-white p-12 relative overflow-hidden">
        <div className="absolute -top-24 -right-24 h-80 w-80 rounded-full bg-indigo-600/20 blur-3xl" />
        <div className="absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-violet-600/20 blur-3xl" />

        <div className="relative z-10 flex items-center justify-between">
          <Link to="/" className="text-3xl font-black tracking-tight">
            Nexora<span className="text-indigo-400">.</span>
          </Link>
          <Badge className="bg-indigo-500/20 text-indigo-200 border-indigo-400/30">
            Auth Portal
          </Badge>
        </div>

        <div className="relative z-10 space-y-6 max-w-md">
          <h1 className="text-4xl font-black leading-tight">
            Manage your store, orders, and wishlist in one place.
          </h1>
          <p className="text-slate-300 leading-relaxed">
            Sign in to unlock the Nexora Dashboard—manage DummyJSON catalog
            products, track orders, and sync your cart with Redux state.
          </p>

          <div className="space-y-4 pt-4">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-indigo-500/20 text-indigo-300">
                <FiShoppingBag className="h-5 w-5" />
              </div>
              <div>
                <p className="font-semibold text-sm">Live Catalog Sync</p>
                <p className="text-xs text-slate-400">
                  Real-time product browsing and instant detail views.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-indigo-500/20 text-indigo-300">
                <FiTrendingUp className="h-5 w-5" />
              </div>
              <div>
                <p className="font-semibold text-sm">Admin Dashboard</p>
                <p className="text-xs text-slate-400">
                  Create, edit, and filter inventory with Redux Toolkit.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-indigo-500/20 text-indigo-300">
                <FiShield className="h-5 w-5" />
              </div>
              <div>
                <p className="font-semibold text-sm">Persistent Sessions</p>
                <p className="text-xs text-slate-400">
                  Your cart, wishlist, and session stay saved locally.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="relative z-10 text-xs text-slate-400 flex items-center justify-between">
          <span>© {CURRENT_YEAR} Nexora Commerce</span>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-slate-200 hover:text-white"
          >
            <FiArrowLeft className="h-3.5 w-3.5" /> Back to Store
          </Link>
        </div>
      </div>

      {/* Right Auth Form Container */}
      <div className="flex flex-col justify-between p-6 sm:p-10 lg:p-14">
        <div className="flex items-center justify-between lg:justify-end">
          <Link to="/" className="lg:hidden text-2xl font-black tracking-tight">
            Nexora<span className="text-primary">.</span>
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground"
          >
            <FiArrowLeft className="h-4 w-4" /> Back to Store
          </Link>
        </div>

        <div className="my-auto py-8 w-full max-w-md mx-auto">
          <Outlet />
        </div>

        <p className="text-center text-xs text-muted-foreground">
          Protected by Nexora Redux Auth
        </p>
      </div>
    </div>
  );
};

export default AuthLayout;
