import { useState } from "react";
import { Link } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import {
  FiHeart,
  FiShoppingCart,
  FiStar,
  FiCheck,
  FiEye,
} from "react-icons/fi";
import { FaHeart } from "react-icons/fa6";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { addToCart, toggleWishlist } from "@/store/cartSlice";

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();
  const [justAdded, setJustAdded] = useState(false);

  const isWishlisted = useSelector((state) =>
    state.cart.wishlist.some((item) => item.id === product.id),
  );

  const originalPrice =
    product.discountPercentage > 0
      ? (product.price / (1 - product.discountPercentage / 100)).toFixed(2)
      : null;

  const handleAddToCart = () => {
    dispatch(addToCart({ product, quantity: 1 }));
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <Card className="group overflow-hidden flex flex-col justify-between transition-all hover:shadow-md">
      <div>
        <div className="relative aspect-[4/3] bg-muted/50 overflow-hidden">
          <Link to={`/products/${product.id}`} className="block h-full w-full">
            <img
              src={product.thumbnail}
              alt={product.title}
              loading="lazy"
              className="h-full w-full object-contain p-4 transition-transform duration-500 group-hover:scale-105"
            />
          </Link>

          <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
            {product.discountPercentage >= 5 && (
              <Badge variant="default" className="shadow-xs">
                -{Math.round(product.discountPercentage)}%
              </Badge>
            )}
            {product.stock <= 5 && (
              <Badge variant="warning">Low Stock</Badge>
            )}
          </div>

          <button
            type="button"
            onClick={() => dispatch(toggleWishlist(product))}
            aria-label={
              isWishlisted ? "Remove from wishlist" : "Add to wishlist"
            }
            className="absolute top-3 right-3 h-9 w-9 rounded-full bg-background/90 backdrop-blur border flex items-center justify-center text-muted-foreground hover:text-rose-500 transition-colors shadow-xs cursor-pointer"
          >
            {isWishlisted ? (
              <FaHeart className="h-4 w-4 text-rose-500" />
            ) : (
              <FiHeart className="h-4 w-4" />
            )}
          </button>
        </div>

        <CardContent className="p-5 pb-3">
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-primary">
              {product.category?.replace(/-/g, " ")}
            </span>
            <span className="inline-flex items-center gap-1 text-xs font-medium text-amber-600">
              <FiStar className="h-3.5 w-3.5 fill-amber-400 text-amber-500" />
              {Number(product.rating || 4.5).toFixed(1)}
            </span>
          </div>

          <Link
            to={`/products/${product.id}`}
            className="font-semibold text-base leading-snug line-clamp-1 hover:text-primary transition-colors"
          >
            {product.title}
          </Link>

          <p className="text-xs text-muted-foreground line-clamp-2 mt-1.5 min-h-[32px]">
            {product.description}
          </p>

          <div className="flex items-baseline gap-2 mt-3">
            <span className="text-xl font-bold text-foreground">
              ${Number(product.price).toFixed(2)}
            </span>
            {originalPrice && (
              <span className="text-xs text-muted-foreground line-through">
                ${originalPrice}
              </span>
            )}
          </div>
        </CardContent>
      </div>

      <CardFooter className="p-5 pt-2 gap-2">
        <Button
          type="button"
          className="flex-1"
          variant={justAdded ? "secondary" : "default"}
          onClick={handleAddToCart}
          disabled={product.stock === 0}
        >
          {justAdded ? (
            <>
              <FiCheck className="h-4 w-4 text-emerald-600" />
              Added
            </>
          ) : (
            <>
              <FiShoppingCart className="h-4 w-4" />
              {product.stock === 0 ? "Out of Stock" : "Add to Cart"}
            </>
          )}
        </Button>

        <Button
          variant="outline"
          size="icon"
          asChild
          aria-label={`View details for ${product.title}`}
        >
          <Link to={`/products/${product.id}`}>
            <FiEye className="h-4 w-4" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
};

export default ProductCard;
