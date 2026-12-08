import { Link } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { FiHeart, FiShoppingCart, FiTrash2 } from "react-icons/fi";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { addToCart, toggleWishlist } from "@/store/cartSlice";

const DashboardWishlist = () => {
  const dispatch = useDispatch();
  const wishlist = useSelector((state) => state.cart.wishlist);

  if (wishlist.length === 0) {
    return (
      <Card>
        <CardContent className="p-12 text-center space-y-3">
          <div className="mx-auto h-12 w-12 rounded-full bg-muted flex items-center justify-center text-muted-foreground">
            <FiHeart className="h-6 w-6" />
          </div>
          <h2 className="text-xl font-bold">Your Wishlist is Empty</h2>
          <p className="text-sm text-muted-foreground">
            Tap the heart icon on any product in the Shop to save it here.
          </p>
          <Button asChild>
            <Link to="/shop">Browse Products</Link>
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {wishlist.map((item) => (
        <Card key={item.id}>
          <CardContent className="p-5 space-y-4">
            <Link
              to={`/products/${item.id}`}
              className="block h-40 rounded-lg bg-muted/40 p-3 flex items-center justify-center"
            >
              <img
                src={item.thumbnail}
                alt={item.title}
                className="h-full w-full object-contain"
              />
            </Link>

            <div>
              <p className="text-xs uppercase font-semibold text-primary">
                {item.category?.replace(/-/g, " ")}
              </p>
              <Link
                to={`/products/${item.id}`}
                className="font-bold text-base hover:text-primary line-clamp-1 mt-0.5 block"
              >
                {item.title}
              </Link>
              <p className="text-lg font-black mt-1">
                ${Number(item.price).toFixed(2)}
              </p>
            </div>

            <div className="flex gap-2">
              <Button
                type="button"
                className="flex-1"
                onClick={() => dispatch(addToCart({ product: item, quantity: 1 }))}
              >
                <FiShoppingCart className="h-4 w-4" /> Move to Cart
              </Button>
              <Button
                type="button"
                variant="outline"
                size="icon"
                aria-label="Remove from wishlist"
                onClick={() => dispatch(toggleWishlist(item))}
              >
                <FiTrash2 className="h-4 w-4 text-destructive" />
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default DashboardWishlist;
