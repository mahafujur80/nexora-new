import { useState } from "react";
import { Link, NavLink, Navigate, Outlet, useLocation } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import {
  FiHome,
  FiPackage,
  FiShoppingBag,
  FiHeart,
  FiSettings,
  FiLogOut,
  FiMenu,
  FiX,
  FiExternalLink,
  FiShoppingCart,
} from "react-icons/fi";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { logout } from "@/store/authSlice";

const sidebarLinks = [
  { name: "Overview", path: "/dashboard", icon: FiHome, end: true },
  { name: "Products", path: "/dashboard/products", icon: FiPackage },
  { name: "Orders", path: "/dashboard/orders", icon: FiShoppingBag },
  { name: "Wishlist", path: "/dashboard/wishlist", icon: FiHeart },
  { name: "Settings", path: "/dashboard/settings", icon: FiSettings },
];

function SidebarContent({ user, ordersCount, onNavigate, onLogout }) {
  return (
    <div className="flex h-full flex-col justify-between p-4">
      <div>
        <div className="flex items-center justify-between px-2 py-2">
          <Link to="/" className="text-2xl font-black tracking-tight">
            Nexora<span className="text-primary">.</span>
          </Link>
          <Badge variant="secondary">Admin</Badge>
        </div>

        <Separator className="my-4" />

        <nav className="space-y-1">
          {sidebarLinks.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.end}
                onClick={onNavigate}
                className={({ isActive }) =>
                  `flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-primary text-primary-foreground shadow-xs"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  }`
                }
              >
                <span className="flex items-center gap-3">
                  <Icon className="h-4 w-4" />
                  {item.name}
                </span>
                {item.name === "Orders" && ordersCount > 0 && (
                  <span className="text-[11px] rounded-full px-2 py-0.5 bg-background/20 font-semibold">
                    {ordersCount}
                  </span>
                )}
              </NavLink>
            );
          })}
        </nav>
      </div>

      <div className="space-y-3 pt-4 border-t">
        <Button variant="outline" className="w-full justify-start" asChild>
          <Link to="/shop">
            <FiExternalLink className="h-4 w-4" />
            View Storefront
          </Link>
        </Button>

        <div className="flex items-center gap-3 rounded-lg bg-muted/60 p-2.5">
          <Avatar className="h-9 w-9">
            <AvatarImage src={user?.avatar} alt={user?.name} />
            <AvatarFallback>
              {user?.name?.slice(0, 2).toUpperCase() || "NX"}
            </AvatarFallback>
          </Avatar>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold">{user?.name}</p>
            <p className="truncate text-xs text-muted-foreground">
              {user?.email}
            </p>
          </div>
        </div>

        <Button
          variant="ghost"
          className="w-full justify-start text-destructive hover:text-destructive hover:bg-destructive/10"
          onClick={onLogout}
        >
          <FiLogOut className="h-4 w-4" />
          Sign Out
        </Button>
      </div>
    </div>
  );
}

const DashboardLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const dispatch = useDispatch();

  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const cartCount = useSelector((state) =>
    state.cart.items.reduce((sum, item) => sum + item.quantity, 0),
  );
  const ordersCount = useSelector((state) => state.cart.orders.length);

  if (!isAuthenticated) {
    return <Navigate to="/auth/login" state={{ from: location }} replace />;
  }

  const activeTitle =
    sidebarLinks.find((item) =>
      item.end
        ? location.pathname === item.path
        : location.pathname.startsWith(item.path),
    )?.name || "Dashboard";

  return (
    <div className="min-h-screen flex bg-muted/30">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 border-r bg-background">
        <div className="sticky top-0 h-screen">
          <SidebarContent
            user={user}
            ordersCount={ordersCount}
            onNavigate={() => setSidebarOpen(false)}
            onLogout={() => dispatch(logout())}
          />
        </div>
      </aside>

      {/* Mobile Sidebar Drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/50"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="relative z-10 w-72 bg-background border-r h-full">
            <button
              type="button"
              aria-label="Close sidebar"
              onClick={() => setSidebarOpen(false)}
              className="absolute right-3 top-4 p-1.5 rounded-md text-muted-foreground hover:bg-muted cursor-pointer"
            >
              <FiX className="h-5 w-5" />
            </button>
            <SidebarContent
              user={user}
              ordersCount={ordersCount}
              onNavigate={() => setSidebarOpen(false)}
              onLogout={() => dispatch(logout())}
            />
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 h-16 border-b bg-background/95 backdrop-blur px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="lg:hidden"
              aria-label="Open menu"
              onClick={() => setSidebarOpen(true)}
            >
              <FiMenu className="h-5 w-5" />
            </Button>
            <div>
              <h1 className="text-lg font-bold leading-none">{activeTitle}</h1>
              <p className="text-xs text-muted-foreground mt-0.5 hidden sm:block">
                Nexora Store Management & Analytics
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <Button variant="outline" size="sm" asChild>
              <Link to="/cart" className="gap-2">
                <FiShoppingCart className="h-4 w-4" />
                <span>Cart ({cartCount})</span>
              </Link>
            </Button>
            <Button size="sm" asChild>
              <Link to="/shop">Browse Shop</Link>
            </Button>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
