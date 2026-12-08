import { useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { FiRefreshCw, FiSearch, FiX } from "react-icons/fi";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import {
  fetchCategories,
  fetchProducts,
  resetFilters,
  setSearchQuery,
  setSelectedCategory,
  setSortBy,
} from "@/store/productsSlice";
import ProductCard from "../Share/ProductCard";

const Shop = () => {
  const dispatch = useDispatch();
  const {
    items,
    categories,
    status,
    error,
    searchQuery,
    selectedCategory,
    sortBy,
  } = useSelector((state) => state.products);

  useEffect(() => {
    if (items.length === 0) {
      dispatch(fetchProducts({ limit: 100 }));
    }
    if (categories.length === 0) {
      dispatch(fetchCategories());
    }
  }, [dispatch, items.length, categories.length]);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return items
      .filter((product) => {
        const matchesCategory =
          selectedCategory === "all" || product.category === selectedCategory;
        const matchesQuery =
          !query ||
          product.title?.toLowerCase().includes(query) ||
          product.description?.toLowerCase().includes(query) ||
          product.brand?.toLowerCase().includes(query) ||
          product.category?.toLowerCase().includes(query);
        return matchesCategory && matchesQuery;
      })
      .sort((a, b) => {
        if (sortBy === "price-asc") return a.price - b.price;
        if (sortBy === "price-desc") return b.price - a.price;
        if (sortBy === "rating") return (b.rating || 0) - (a.rating || 0);
        if (sortBy === "discount")
          return (b.discountPercentage || 0) - (a.discountPercentage || 0);
        return a.id - b.id;
      });
  }, [items, searchQuery, selectedCategory, sortBy]);

  return (
    <section className="max-w-7xl mx-auto px-5 lg:px-8 py-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-primary font-semibold text-xs uppercase tracking-wider">
            DummyJSON Live Catalog
          </p>
          <h1 className="text-3xl sm:text-4xl font-black mt-1">
            Explore Products
          </h1>
          <p className="text-muted-foreground mt-1 text-sm">
            Click any product to view its full gallery, specs, and customer
            reviews.
          </p>
        </div>

        <Badge variant="secondary" className="self-start md:self-auto">
          Showing {filteredProducts.length} of {items.length} products
        </Badge>
      </div>

      {/* Filters Toolbar */}
      <Card className="mb-8">
        <CardContent className="p-4 flex flex-col lg:flex-row gap-3 items-stretch lg:items-center justify-between">
          <div className="relative flex-1">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              value={searchQuery}
              onChange={(e) => dispatch(setSearchQuery(e.target.value))}
              placeholder="Search by name, brand, or keyword..."
              className="pl-9"
            />
          </div>

          <div className="flex flex-wrap sm:flex-nowrap items-center gap-3">
            <Select
              aria-label="Filter by category"
              value={selectedCategory}
              onChange={(e) => dispatch(setSelectedCategory(e.target.value))}
              className="sm:w-52"
            >
              <option value="all">All Categories</option>
              {categories.map((cat) => {
                const slug = typeof cat === "string" ? cat : cat.slug;
                const name = typeof cat === "string" ? cat : cat.name;
                return (
                  <option key={slug} value={slug}>
                    {name}
                  </option>
                );
              })}
            </Select>

            <Select
              aria-label="Sort products"
              value={sortBy}
              onChange={(e) => dispatch(setSortBy(e.target.value))}
              className="sm:w-48"
            >
              <option value="default">Default Sorting</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
              <option value="discount">Biggest Discount</option>
            </Select>

            {(searchQuery ||
              selectedCategory !== "all" ||
              sortBy !== "default") && (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => dispatch(resetFilters())}
              >
                <FiX className="h-4 w-4" /> Reset
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Error State */}
      {status === "failed" && items.length === 0 && (
        <Card className="my-10">
          <CardContent className="p-10 text-center space-y-4">
            <p className="text-destructive font-semibold">
              {error || "Unable to load products from DummyJSON."}
            </p>
            <Button onClick={() => dispatch(fetchProducts({ limit: 100 }))}>
              <FiRefreshCw className="h-4 w-4" /> Try Again
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Loading Skeletons */}
      {status === "loading" && items.length === 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {Array.from({ length: 8 }).map((_, idx) => (
            <Card key={idx}>
              <CardContent className="p-5 space-y-3">
                <Skeleton className="h-44 w-full rounded-lg" />
                <Skeleton className="h-4 w-20" />
                <Skeleton className="h-5 w-3/4" />
                <Skeleton className="h-8 w-full" />
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Product Grid */}
      {filteredProducts.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}

      {/* Empty State */}
      {status === "succeeded" && filteredProducts.length === 0 && (
        <Card className="my-10">
          <CardContent className="p-12 text-center space-y-3">
            <h2 className="text-xl font-bold">No matching products</h2>
            <p className="text-muted-foreground text-sm">
              Try clearing your search or choosing another category.
            </p>
            <Button
              variant="outline"
              onClick={() => dispatch(resetFilters())}
            >
              Reset Filters
            </Button>
          </CardContent>
        </Card>
      )}
    </section>
  );
};

export default Shop;
