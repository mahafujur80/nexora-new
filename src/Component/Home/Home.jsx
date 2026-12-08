import { useEffect } from "react";
import { Link, useNavigate } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { FiArrowRight, FiBox, FiShield, FiZap, FiTruck } from "react-icons/fi";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import {
  fetchCategories,
  fetchProducts,
  setSelectedCategory,
} from "@/store/productsSlice";
import ProductCard from "../Share/ProductCard";

const Home = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { items, categories, status } = useSelector((state) => state.products);

  useEffect(() => {
    if (items.length === 0) {
      dispatch(fetchProducts({ limit: 100 }));
    }
    if (categories.length === 0) {
      dispatch(fetchCategories());
    }
  }, [dispatch, items.length, categories.length]);

  const featuredProducts = [...items]
    .sort((a, b) => (b.rating || 0) - (a.rating || 0))
    .slice(0, 8);

  const featuredCategories = categories.slice(0, 6).map((cat) => {
    const slug = typeof cat === "string" ? cat : cat.slug;
    const name = typeof cat === "string" ? cat : cat.name;
    const sample = items.find((p) => p.category === slug);
    const count = items.filter((p) => p.category === slug).length;
    return { slug, name, thumbnail: sample?.thumbnail, count };
  });

  const handleCategoryClick = (slug) => {
    dispatch(setSelectedCategory(slug));
    navigate("/shop");
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-muted/30 border-b">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 py-16 lg:py-24 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <Badge variant="secondary" className="mb-5 px-3 py-1.5 text-primary">
              <FiZap className="h-3.5 w-3.5" />
              Powered by DummyJSON & Redux Toolkit
            </Badge>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight">
              Shop Smarter.
              <span className="text-primary block">Live Better.</span>
            </h1>

            <p className="text-muted-foreground text-lg mt-5 max-w-lg leading-relaxed">
              Explore curated products across beauty, electronics, home decor,
              and fashion—complete with instant details, Redux cart sync, and a
              full admin dashboard.
            </p>

            <div className="flex flex-wrap gap-3 mt-8">
              <Button size="lg" asChild>
                <Link to="/shop">
                  Shop Catalog <FiArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link to="/dashboard">Open Dashboard</Link>
              </Button>
            </div>

            <div className="grid grid-cols-3 gap-6 mt-10 pt-8 border-t max-w-md">
              <div>
                <p className="text-2xl font-black">{items.length || "100"}+</p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Live Products
                </p>
              </div>
              <div>
                <p className="text-2xl font-black">
                  {categories.length || "20"}+
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Categories
                </p>
              </div>
              <div>
                <p className="text-2xl font-black">4.9</p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Avg Rating
                </p>
              </div>
            </div>
          </div>

          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1000"
              alt="Nexora shopping collection"
              className="w-full h-[380px] lg:h-[480px] object-cover rounded-3xl shadow-xl"
            />
            <Card className="absolute bottom-5 left-5 right-5 sm:right-auto sm:w-72 shadow-lg">
              <CardContent className="p-4 flex items-center gap-3">
                <div className="h-10 w-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                  <FiTruck className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-bold">Fast Global Delivery</p>
                  <p className="text-xs text-muted-foreground">
                    Free shipping on orders over $100
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Value Pillars */}
      <section className="max-w-7xl mx-auto px-5 lg:px-8 py-10">
        <div className="grid sm:grid-cols-3 gap-4">
          {[
            {
              icon: FiBox,
              title: "Real API Catalog",
              desc: "Live products, pricing, reviews, and stock fetched from DummyJSON.",
            },
            {
              icon: FiShield,
              title: "Redux State Sync",
              desc: "Cart, wishlist, auth, and orders persist across every layout.",
            },
            {
              icon: FiTruck,
              title: "Built with shadcn/ui",
              desc: "Accessible, responsive components styled with Tailwind CSS.",
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <Card key={item.title} className="bg-muted/20">
                <CardContent className="p-5 flex items-start gap-3.5">
                  <div className="p-2.5 rounded-lg bg-primary/10 text-primary shrink-0">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="font-semibold text-sm">{item.title}</h2>
                    <p className="text-xs text-muted-foreground mt-1">
                      {item.desc}
                    </p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Featured Categories */}
      <section className="max-w-7xl mx-auto px-5 lg:px-8 py-12">
        <div className="flex justify-between items-end mb-8">
          <div>
            <p className="text-primary font-semibold text-xs uppercase tracking-wider">
              Explore Collection
            </p>
            <h2 className="text-3xl font-black mt-1">Shop by Category</h2>
          </div>
          <Button variant="ghost" asChild>
            <Link to="/categories">
              View All <FiArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {featuredCategories.map((cat) => (
            <button
              key={cat.slug}
              type="button"
              onClick={() => handleCategoryClick(cat.slug)}
              className="group text-left cursor-pointer"
            >
              <Card className="overflow-hidden transition-all hover:border-primary hover:shadow-md h-full">
                <CardContent className="p-4 flex flex-col items-center text-center gap-3">
                  <div className="h-20 w-20 rounded-xl bg-muted/50 p-2 flex items-center justify-center overflow-hidden">
                    {cat.thumbnail ? (
                      <img
                        src={cat.thumbnail}
                        alt={cat.name}
                        className="h-full w-full object-contain group-hover:scale-110 transition-transform"
                      />
                    ) : (
                      <FiBox className="h-7 w-7 text-muted-foreground" />
                    )}
                  </div>
                  <div>
                    <p className="font-semibold text-sm capitalize line-clamp-1">
                      {cat.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {cat.count} items
                    </p>
                  </div>
                </CardContent>
              </Card>
            </button>
          ))}
        </div>
      </section>

      {/* Trending Products */}
      <section className="max-w-7xl mx-auto px-5 lg:px-8 py-12">
        <div className="flex justify-between items-end mb-8">
          <div>
            <p className="text-primary font-semibold text-xs uppercase tracking-wider">
              Top Rated Picks
            </p>
            <h2 className="text-3xl font-black mt-1">Trending Products</h2>
          </div>
          <Button variant="outline" asChild>
            <Link to="/shop">
              Browse All <FiArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        {status === "loading" && items.length === 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, idx) => (
              <Card key={idx}>
                <CardContent className="p-5 space-y-3">
                  <Skeleton className="h-44 w-full rounded-lg" />
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-5 w-3/4" />
                  <Skeleton className="h-9 w-full" />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* Promo Banner */}
      <section className="max-w-7xl mx-auto px-5 lg:px-8 py-12 pb-20">
        <div className="rounded-3xl bg-primary text-primary-foreground px-8 py-14 md:p-16 text-center">
          <p className="uppercase tracking-widest text-primary-foreground/80 text-xs font-semibold">
            Ready to Explore?
          </p>
          <h2 className="text-3xl md:text-5xl font-black mt-3">
            Great Deals. Better Living.
          </h2>
          <p className="text-primary-foreground/90 mt-3 max-w-xl mx-auto">
            Sign in to manage catalog items in the Admin Dashboard or explore
            detailed specs and customer reviews on every product.
          </p>
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            <Button size="lg" variant="secondary" asChild>
              <Link to="/shop">
                Start Shopping <FiArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="bg-transparent border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
              asChild
            >
              <Link to="/auth/login">Sign In / Dashboard</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
