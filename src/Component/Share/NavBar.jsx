import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import {
  FiSearch,
  FiShoppingBag,
  FiHeart,
  FiUser,
  FiMenu,
  FiX,
  FiGrid,
  FiLogOut,
} from "react-icons/fi";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { setSearchQuery } from "@/store/productsSlice";
import { logout } from "@/store/authSlice";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "Shop", path: "/shop" },
  { name: "Categories", path: "/categories" },
  { name: "About", path: "/about" },
  { name: "Contact", path: "/contact" },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const searchQuery = useSelector((state) => state.products.searchQuery);
  const cartItems = useSelector((state) => state.cart.items);
  const wishlistItems = useSelector((state) => state.cart.wishlist);
  const { isAuthenticated, user } = useSelector((state) => state.auth);

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    navigate("/shop");
    setSearchOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <nav className="max-w-7xl mx-auto px-5 lg:px-8 h-18 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link
          to="/"
          className="text-2xl sm:text-3xl font-black tracking-tight text-foreground shrink-0"
        >
          Nexora<span className="text-primary">.</span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors ${
                  isActive
                    ? "text-primary font-semibold"
                    : "text-muted-foreground hover:text-foreground"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          {searchOpen ? (
            <form
              onSubmit={handleSearchSubmit}
              className="hidden sm:flex items-center gap-1.5"
            >
              <Input
                type="search"
                value={searchQuery}
                onChange={(e) => dispatch(setSearchQuery(e.target.value))}
                placeholder="Search products..."
                className="h-9 w-48 lg:w-60"
                autoFocus
              />
              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label="Close search"
                onClick={() => setSearchOpen(false)}
              >
                <FiX className="h-4 w-4" />
              </Button>
            </form>
          ) : (
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label="Search products"
              onClick={() => setSearchOpen(true)}
            >
              <FiSearch className="h-5 w-5" />
            </Button>
          )}

          <Button
            variant="ghost"
            size="icon"
            asChild
            className="relative"
            aria-label="Wishlist"
          >
            <Link to="/dashboard/wishlist">
              <FiHeart className="h-5 w-5" />
              {wishlistItems.length > 0 && (
                <Badge className="absolute -top-1 -right-1 h-4 min-w-4 px-1 text-[10px] justify-center">
                  {wishlistItems.length}
                </Badge>
              )}
            </Link>
          </Button>

          <Button
            variant="ghost"
            size="icon"
            asChild
            className="relative"
            aria-label="Shopping cart"
          >
            <Link to="/cart">
              <FiShoppingBag className="h-5 w-5" />
              <Badge className="absolute -top-1 -right-1 h-4 min-w-4 px-1 text-[10px] justify-center">
                {cartCount}
              </Badge>
            </Link>
          </Button>

          {isAuthenticated ? (
            <div className="hidden sm:flex items-center gap-2 pl-1">
              <Button variant="outline" size="sm" asChild>
                <Link to="/dashboard" className="gap-2">
                  <Avatar className="h-5 w-5">
                    <AvatarImage src={user?.avatar} alt={user?.name} />
                    <AvatarFallback>
                      {user?.name?.slice(0, 2).toUpperCase() || "NX"}
                    </AvatarFallback>
                  </Avatar>
                  <span className="hidden lg:inline">Dashboard</span>
                </Link>
              </Button>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Sign out"
                title="Sign out"
                onClick={() => dispatch(logout())}
              >
                <FiLogOut className="h-4 w-4" />
              </Button>
            </div>
          ) : (
            <div className="hidden sm:flex items-center gap-2 pl-1">
              <Button variant="ghost" size="sm" asChild>
                <Link to="/auth/login">
                  <FiUser className="h-4 w-4" />
                  Sign In
                </Link>
              </Button>
              <Button size="sm" asChild>
                <Link to="/dashboard">
                  <FiGrid className="h-4 w-4" />
                  Dashboard
                </Link>
              </Button>
            </div>
          )}

          {/* Mobile Toggle */}
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? (
              <FiX className="h-5 w-5" />
            ) : (
              <FiMenu className="h-5 w-5" />
            )}
          </Button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden border-t bg-background px-5 py-4 space-y-3">
          <form onSubmit={handleSearchSubmit} className="flex gap-2">
            <Input
              type="search"
              value={searchQuery}
              onChange={(e) => dispatch(setSearchQuery(e.target.value))}
              placeholder="Search products..."
            />
            <Button type="submit" size="sm">
              Go
            </Button>
          </form>

          <div className="flex flex-col space-y-1 pt-1">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2 text-sm font-medium ${
                    isActive
                      ? "bg-primary/10 text-primary"
                      : "text-foreground hover:bg-muted"
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </div>

          <div className="pt-2 border-t flex gap-2">
            <Button variant="outline" size="sm" className="flex-1" asChild>
              <Link to="/dashboard" onClick={() => setMenuOpen(false)}>
                <FiGrid className="h-4 w-4" /> Dashboard
              </Link>
            </Button>
            {isAuthenticated ? (
              <Button
                variant="destructive"
                size="sm"
                onClick={() => {
                  dispatch(logout());
                  setMenuOpen(false);
                }}
              >
                <FiLogOut className="h-4 w-4" /> Sign Out
              </Button>
            ) : (
              <Button size="sm" className="flex-1" asChild>
                <Link to="/auth/login" onClick={() => setMenuOpen(false)}>
                  <FiUser className="h-4 w-4" /> Sign In
                </Link>
              </Button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
