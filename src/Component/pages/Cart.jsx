import { useState } from "react";
import { Link } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import {
  FiArrowRight,
  FiCheckCircle,
  FiMinus,
  FiPlus,
  FiShoppingBag,
  FiTrash2,
} from "react-icons/fi";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import {
  clearCart,
  placeOrder,
  removeFromCart,
  updateQuantity,
} from "@/store/cartSlice";

const Cart = () => {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const user = useSelector((state) => state.auth.user);

  const [customerName, setCustomerName] = useState(user?.name || "");
  const [customerEmail, setCustomerEmail] = useState(user?.email || "");
  const [shippingAddress, setShippingAddress] = useState("");
  const [orderPlaced, setOrderPlaced] = useState(false);

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  const shipping = subtotal > 100 || subtotal === 0 ? 0 : 9.99;
  const total = subtotal + shipping;

  const handleCheckout = (e) => {
    e.preventDefault();
    if (cartItems.length === 0) return;
    dispatch(
      placeOrder({
        customerName: customerName || "Guest Shopper",
        customerEmail: customerEmail || "guest@nexora.io",
        shippingAddress: shippingAddress || "Standard Delivery",
      }),
    );
    setOrderPlaced(true);
  };

  if (orderPlaced) {
    return (
      <section className="max-w-2xl mx-auto px-5 py-20 text-center">
        <Card>
          <CardContent className="p-10 space-y-4">
            <div className="mx-auto h-14 w-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
              <FiCheckCircle className="h-8 w-8" />
            </div>
            <h1 className="text-3xl font-black">Order Confirmed!</h1>
            <p className="text-muted-foreground">
              Your order has been saved in Redux state and added to your
              Dashboard order history.
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-4">
              <Button asChild>
                <Link to="/dashboard/orders">View in Dashboard</Link>
              </Button>
              <Button variant="outline" asChild>
                <Link to="/shop">Continue Shopping</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>
    );
  }

  if (cartItems.length === 0) {
    return (
      <section className="max-w-2xl mx-auto px-5 py-20 text-center">
        <Card>
          <CardContent className="p-10 space-y-4">
            <div className="mx-auto h-14 w-14 rounded-full bg-muted text-muted-foreground flex items-center justify-center">
              <FiShoppingBag className="h-7 w-7" />
            </div>
            <h1 className="text-2xl font-bold">Your Cart is Empty</h1>
            <p className="text-muted-foreground">
              Explore our DummyJSON catalog and add products to your cart.
            </p>
            <Button asChild>
              <Link to="/shop">
                Explore Shop <FiArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </section>
    );
  }

  return (
    <section className="max-w-7xl mx-auto px-5 lg:px-8 py-12">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-black">Shopping Cart</h1>
          <p className="text-muted-foreground text-sm mt-1">
            {cartItems.reduce((sum, i) => sum + i.quantity, 0)} item(s) in your
            bag
          </p>
        </div>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => dispatch(clearCart())}
        >
          <FiTrash2 className="h-4 w-4" /> Clear Cart
        </Button>
      </div>

      <div className="grid lg:grid-cols-3 gap-8 items-start">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {cartItems.map((item) => (
            <Card key={item.id}>
              <CardContent className="p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <Link
                  to={`/products/${item.id}`}
                  className="h-24 w-24 rounded-xl bg-muted/40 p-2 shrink-0 flex items-center justify-center"
                >
                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    className="h-full w-full object-contain"
                  />
                </Link>

                <div className="flex-1 min-w-0">
                  <p className="text-xs uppercase font-semibold text-primary">
                    {item.category?.replace(/-/g, " ")}
                  </p>
                  <Link
                    to={`/products/${item.id}`}
                    className="font-bold text-base hover:text-primary line-clamp-1"
                  >
                    {item.title}
                  </Link>
                  <p className="text-sm text-muted-foreground mt-0.5">
                    ${Number(item.price).toFixed(2)} each
                  </p>
                </div>

                <div className="flex items-center gap-4 self-end sm:self-center">
                  <div className="inline-flex items-center rounded-lg border">
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      aria-label="Decrease quantity"
                      onClick={() =>
                        dispatch(
                          updateQuantity({
                            id: item.id,
                            quantity: item.quantity - 1,
                          }),
                        )
                      }
                    >
                      <FiMinus className="h-3.5 w-3.5" />
                    </Button>
                    <span className="w-8 text-center text-sm font-semibold">
                      {item.quantity}
                    </span>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      aria-label="Increase quantity"
                      onClick={() =>
                        dispatch(
                          updateQuantity({
                            id: item.id,
                            quantity: item.quantity + 1,
                          }),
                        )
                      }
                    >
                      <FiPlus className="h-3.5 w-3.5" />
                    </Button>
                  </div>

                  <p className="font-bold w-20 text-right">
                    ${(item.price * item.quantity).toFixed(2)}
                  </p>

                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    aria-label="Remove item"
                    className="text-destructive hover:text-destructive"
                    onClick={() => dispatch(removeFromCart(item.id))}
                  >
                    <FiTrash2 className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Summary & Checkout */}
        <Card>
          <CardHeader>
            <CardTitle>Order Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-medium">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Shipping</span>
                <span className="font-medium">
                  {shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}
                </span>
              </div>
              <Separator className="my-2" />
              <div className="flex justify-between text-base font-bold">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>

            <form onSubmit={handleCheckout} className="space-y-3 pt-2 border-t">
              <div className="space-y-1.5">
                <Label htmlFor="checkout-name">Full Name</Label>
                <Input
                  id="checkout-name"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Alex Morgan"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="checkout-email">Email</Label>
                <Input
                  id="checkout-email"
                  type="email"
                  required
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  placeholder="alex@example.com"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="checkout-address">Shipping Address</Label>
                <Input
                  id="checkout-address"
                  required
                  value={shippingAddress}
                  onChange={(e) => setShippingAddress(e.target.value)}
                  placeholder="123 Market St, Suite 4B"
                />
              </div>
              <Button type="submit" size="lg" className="w-full mt-2">
                Place Order (${total.toFixed(2)})
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default Cart;
