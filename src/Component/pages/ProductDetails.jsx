import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import {
  FiArrowLeft,
  FiCheck,
  FiHeart,
  FiMinus,
  FiPackage,
  FiPlus,
  FiRotateCcw,
  FiShield,
  FiShoppingBag,
  FiShoppingCart,
  FiStar,
  FiTruck,
} from "react-icons/fi";
import { FaHeart, FaStar } from "react-icons/fa6";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  clearSelectedProduct,
  fetchProductById,
  fetchProducts,
} from "@/store/productsSlice";
import { addToCart, toggleWishlist } from "@/store/cartSlice";
import ProductCard from "../Share/ProductCard";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [imageSelection, setImageSelection] = useState({ id: null, url: "" });
  const [qtySelection, setQtySelection] = useState({ id: null, value: 1 });
  const [addedFeedback, setAddedFeedback] = useState(false);

  const { selectedProduct, detailStatus, detailError, items } = useSelector(
    (state) => state.products,
  );
  const wishlist = useSelector((state) => state.cart.wishlist);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    dispatch(fetchProductById(id));
    if (items.length === 0) {
      dispatch(fetchProducts({ limit: 100 }));
    }
    return () => {
      dispatch(clearSelectedProduct());
    };
  }, [id, dispatch, items.length]);

  const quantity = qtySelection.id === id ? qtySelection.value : 1;
  const setQuantity = (updater) => {
    setQtySelection((prev) => {
      const current = prev.id === id ? prev.value : 1;
      const next = typeof updater === "function" ? updater(current) : updater;
      return { id, value: next };
    });
  };
  const activeImage =
    imageSelection.id === id && imageSelection.url
      ? imageSelection.url
      : selectedProduct?.images?.[0] || selectedProduct?.thumbnail || "";

  const isWishlisted = wishlist.some(
    (item) => item.id === selectedProduct?.id,
  );

  if (detailStatus === "loading" || detailStatus === "idle") {
    return (
      <section className="max-w-7xl mx-auto px-5 lg:px-8 py-12">
        <Skeleton className="h-5 w-64 mb-8" />
        <div className="grid lg:grid-cols-2 gap-10">
          <Skeleton className="h-[440px] w-full rounded-2xl" />
          <div className="space-y-4">
            <Skeleton className="h-6 w-32" />
            <Skeleton className="h-10 w-3/4" />
            <Skeleton className="h-8 w-40" />
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-12 w-full" />
          </div>
        </div>
      </section>
    );
  }

  if (detailStatus === "failed" || !selectedProduct) {
    return (
      <section className="max-w-3xl mx-auto px-5 py-20 text-center">
        <Card>
          <CardContent className="p-10 space-y-4">
            <h1 className="text-2xl font-bold">Product Not Found</h1>
            <p className="text-muted-foreground">
              {detailError || "We couldn't find the product you requested."}
            </p>
            <Button asChild>
              <Link to="/shop">
                <FiArrowLeft className="h-4 w-4" /> Back to Shop
              </Link>
            </Button>
          </CardContent>
        </Card>
      </section>
    );
  }

  const product = selectedProduct;
  const galleryImages =
    product.images?.length > 0 ? product.images : [product.thumbnail];

  const originalPrice =
    product.discountPercentage > 0
      ? (product.price / (1 - product.discountPercentage / 100)).toFixed(2)
      : null;

  const relatedProducts = items
    .filter(
      (item) => item.category === product.category && item.id !== product.id,
    )
    .slice(0, 4);

  const handleAddToCart = () => {
    dispatch(addToCart({ product, quantity }));
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1500);
  };

  const handleBuyNow = () => {
    dispatch(addToCart({ product, quantity }));
    navigate("/cart");
  };

  return (
    <section className="max-w-7xl mx-auto px-5 lg:px-8 py-10 lg:py-14">
      {/* Breadcrumb */}
      <nav className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground mb-8">
        <Link to="/" className="hover:text-foreground">
          Home
        </Link>
        <span>/</span>
        <Link to="/shop" className="hover:text-foreground">
          Shop
        </Link>
        <span>/</span>
        <span className="capitalize">{product.category?.replace(/-/g, " ")}</span>
        <span>/</span>
        <span className="text-foreground font-medium truncate max-w-[220px]">
          {product.title}
        </span>
      </nav>

      {/* Main Product Overview */}
      <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-start">
        {/* Image Gallery */}
        <div className="space-y-4">
          <Card className="overflow-hidden bg-muted/30">
            <div className="aspect-square flex items-center justify-center p-8 relative">
              <img
                src={activeImage || product.thumbnail}
                alt={product.title}
                className="max-h-full max-w-full object-contain"
              />
              {product.discountPercentage > 0 && (
                <Badge className="absolute top-4 left-4 text-xs px-3 py-1">
                  Save {Math.round(product.discountPercentage)}%
                </Badge>
              )}
            </div>
          </Card>

          {galleryImages.length > 1 && (
            <div className="grid grid-cols-4 sm:grid-cols-5 gap-3">
              {galleryImages.map((img, idx) => (
                <button
                  key={`${img}-${idx}`}
                  type="button"
                  onClick={() => setImageSelection({ id, url: img })}
                  className={`aspect-square rounded-xl border bg-muted/30 p-2 overflow-hidden transition-all cursor-pointer ${
                    activeImage === img
                      ? "ring-2 ring-primary border-primary"
                      : "hover:border-foreground/40"
                  }`}
                >
                  <img
                    src={img}
                    alt={`${product.title} preview ${idx + 1}`}
                    className="h-full w-full object-contain"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="secondary" className="uppercase">
                {product.category?.replace(/-/g, " ")}
              </Badge>
              {product.brand && (
                <Badge variant="outline">{product.brand}</Badge>
              )}
              <Badge
                variant={product.stock > 10 ? "success" : "warning"}
              >
                {product.availabilityStatus ||
                  (product.stock > 0 ? "In Stock" : "Out of Stock")}{" "}
                ({product.stock} left)
              </Badge>
            </div>

            <h1 className="text-3xl lg:text-4xl font-black tracking-tight">
              {product.title}
            </h1>

            <div className="flex flex-wrap items-center gap-4 text-sm">
              <div className="flex items-center gap-1.5">
                <div className="flex items-center text-amber-500">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <FaStar
                      key={i}
                      className={`h-4 w-4 ${
                        i < Math.round(product.rating || 4)
                          ? "text-amber-400"
                          : "text-muted"
                      }`}
                    />
                  ))}
                </div>
                <span className="font-semibold">
                  {Number(product.rating || 0).toFixed(1)}
                </span>
                <span className="text-muted-foreground">
                  ({product.reviews?.length || 0} reviews)
                </span>
              </div>

              {product.sku && (
                <span className="text-muted-foreground">
                  SKU: <span className="font-mono text-foreground">{product.sku}</span>
                </span>
              )}
            </div>
          </div>

          <div className="flex items-baseline gap-3">
            <span className="text-4xl font-black text-foreground">
              ${Number(product.price).toFixed(2)}
            </span>
            {originalPrice && (
              <span className="text-lg text-muted-foreground line-through">
                ${originalPrice}
              </span>
            )}
          </div>

          <p className="text-muted-foreground leading-relaxed">
            {product.description}
          </p>

          <Separator />

          {/* Quantity & Actions */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-4">
              <span className="text-sm font-medium">Quantity</span>
              <div className="inline-flex items-center rounded-lg border bg-background">
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                >
                  <FiMinus className="h-4 w-4" />
                </Button>
                <span className="w-12 text-center font-semibold text-sm">
                  {quantity}
                </span>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() =>
                    setQuantity((q) => Math.min(product.stock || 99, q + 1))
                  }
                  aria-label="Increase quantity"
                >
                  <FiPlus className="h-4 w-4" />
                </Button>
              </div>
              {product.minimumOrderQuantity > 1 && (
                <span className="text-xs text-muted-foreground">
                  Min. order: {product.minimumOrderQuantity} units
                </span>
              )}
            </div>

            <div className="flex flex-wrap gap-3">
              <Button
                type="button"
                size="lg"
                className="flex-1 min-w-[180px]"
                onClick={handleAddToCart}
                disabled={product.stock === 0}
              >
                {addedFeedback ? (
                  <>
                    <FiCheck className="h-5 w-5" />
                    Added to Cart
                  </>
                ) : (
                  <>
                    <FiShoppingCart className="h-5 w-5" />
                    Add to Cart
                  </>
                )}
              </Button>

              <Button
                type="button"
                size="lg"
                variant="secondary"
                className="flex-1 min-w-[150px]"
                onClick={handleBuyNow}
                disabled={product.stock === 0}
              >
                <FiShoppingBag className="h-5 w-5" />
                Buy Now
              </Button>

              <Button
                type="button"
                size="lg"
                variant="outline"
                aria-label="Toggle wishlist"
                onClick={() => dispatch(toggleWishlist(product))}
              >
                {isWishlisted ? (
                  <FaHeart className="h-5 w-5 text-rose-500" />
                ) : (
                  <FiHeart className="h-5 w-5" />
                )}
              </Button>
            </div>
          </div>

          {/* Fulfillment Highlights */}
          <div className="grid sm:grid-cols-3 gap-3 pt-2">
            <Card className="bg-muted/30">
              <CardContent className="p-3.5 flex items-start gap-2.5">
                <FiTruck className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                <div className="text-xs">
                  <p className="font-semibold">Shipping</p>
                  <p className="text-muted-foreground mt-0.5">
                    {product.shippingInformation || "Ships in 2-3 business days"}
                  </p>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-muted/30">
              <CardContent className="p-3.5 flex items-start gap-2.5">
                <FiShield className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                <div className="text-xs">
                  <p className="font-semibold">Warranty</p>
                  <p className="text-muted-foreground mt-0.5">
                    {product.warrantyInformation || "1 year standard warranty"}
                  </p>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-muted/30">
              <CardContent className="p-3.5 flex items-start gap-2.5">
                <FiRotateCcw className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                <div className="text-xs">
                  <p className="font-semibold">Returns</p>
                  <p className="text-muted-foreground mt-0.5">
                    {product.returnPolicy || "30 days return policy"}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Product Tabs */}
      <div className="mt-14">
        <Tabs defaultValue="specs">
          <TabsList>
            <TabsTrigger value="specs">Specifications</TabsTrigger>
            <TabsTrigger value="reviews">
              Reviews ({product.reviews?.length || 0})
            </TabsTrigger>
            <TabsTrigger value="shipping">Shipping & Policies</TabsTrigger>
          </TabsList>

          <TabsContent value="specs">
            <Card>
              <CardContent className="p-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-6 text-sm">
                <div>
                  <p className="text-muted-foreground">Brand</p>
                  <p className="font-semibold mt-1">{product.brand || "Nexora"}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Category</p>
                  <p className="font-semibold mt-1 capitalize">
                    {product.category?.replace(/-/g, " ")}
                  </p>
                </div>
                <div>
                  <p className="text-muted-foreground">SKU</p>
                  <p className="font-semibold font-mono mt-1">
                    {product.sku || `NX-${product.id}`}
                  </p>
                </div>
                <div>
                  <p className="text-muted-foreground">Weight</p>
                  <p className="font-semibold mt-1">
                    {product.weight ? `${product.weight} oz` : "Standard"}
                  </p>
                </div>
                <div>
                  <p className="text-muted-foreground">Dimensions (W × H × D)</p>
                  <p className="font-semibold mt-1">
                    {product.dimensions
                      ? `${product.dimensions.width} × ${product.dimensions.height} × ${product.dimensions.depth} cm`
                      : "N/A"}
                  </p>
                </div>
                <div>
                  <p className="text-muted-foreground">Tags</p>
                  <div className="flex flex-wrap gap-1.5 mt-1">
                    {(product.tags || [product.category]).map((tag) => (
                      <Badge key={tag} variant="outline">
                        #{tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="reviews">
            {product.reviews?.length > 0 ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {product.reviews.map((review, index) => (
                  <Card key={`${review.reviewerEmail}-${index}`}>
                    <CardContent className="p-5 space-y-3">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-semibold text-sm">
                            {review.reviewerName}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {new Date(review.date).toLocaleDateString()}
                          </p>
                        </div>
                        <Badge variant="secondary" className="gap-1">
                          <FiStar className="h-3 w-3 fill-amber-400 text-amber-500" />
                          {review.rating}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        "{review.comment}"
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <Card>
                <CardContent className="p-8 text-center text-muted-foreground">
                  No customer reviews yet for this product.
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="shipping">
            <Card>
              <CardContent className="p-6 space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <FiPackage className="h-5 w-5 text-primary mt-0.5" />
                  <div>
                    <p className="font-semibold">Shipping Timeline</p>
                    <p className="text-muted-foreground">
                      {product.shippingInformation || "Ships within 2-3 business days."}
                    </p>
                  </div>
                </div>
                <Separator />
                <div className="flex items-start gap-3">
                  <FiShield className="h-5 w-5 text-primary mt-0.5" />
                  <div>
                    <p className="font-semibold">Warranty Coverage</p>
                    <p className="text-muted-foreground">
                      {product.warrantyInformation || "Covered by standard manufacturer warranty."}
                    </p>
                  </div>
                </div>
                <Separator />
                <div className="flex items-start gap-3">
                  <FiRotateCcw className="h-5 w-5 text-primary mt-0.5" />
                  <div>
                    <p className="font-semibold">Return & Refund Policy</p>
                    <p className="text-muted-foreground">
                      {product.returnPolicy || "30-day hassle-free returns."}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div className="mt-16">
          <div className="flex items-center justify-between mb-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                More in {product.category?.replace(/-/g, " ")}
              </p>
              <h2 className="text-2xl font-bold mt-1">Related Products</h2>
            </div>
            <Button variant="ghost" asChild>
              <Link to="/shop">View All</Link>
            </Button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </div>
      )}
    </section>
  );
};

export default ProductDetails;
