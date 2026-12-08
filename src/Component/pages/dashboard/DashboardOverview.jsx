import { useEffect } from "react";
import { Link } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import {
  FiAlertTriangle,
  FiArrowRight,
  FiDollarSign,
  FiLayers,
  FiPackage,
  FiShoppingBag,
  FiStar,
} from "react-icons/fi";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { fetchCategories, fetchProducts } from "@/store/productsSlice";

const DashboardOverview = () => {
  const dispatch = useDispatch();
  const { items, categories } = useSelector((state) => state.products);
  const { orders, wishlist } = useSelector((state) => state.cart);

  useEffect(() => {
    if (items.length === 0) dispatch(fetchProducts({ limit: 100 }));
    if (categories.length === 0) dispatch(fetchCategories());
  }, [dispatch, items.length, categories.length]);

  const totalRevenue = orders.reduce((sum, o) => sum + (o.total || 0), 0);
  const avgRating =
    items.length > 0
      ? (
          items.reduce((sum, p) => sum + (p.rating || 0), 0) / items.length
        ).toFixed(2)
      : "4.50";

  const lowStockItems = items.filter((p) => (p.stock || 0) <= 10).slice(0, 5);
  const recentProducts = items.slice(0, 6);

  const categoryCounts = items.reduce((acc, item) => {
    acc[item.category] = (acc[item.category] || 0) + 1;
    return acc;
  }, {});
  const topCategories = Object.entries(categoryCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  const stats = [
    {
      label: "Catalog Products",
      value: items.length,
      sub: `${categories.length} active categories`,
      icon: FiPackage,
    },
    {
      label: "Total Orders",
      value: orders.length,
      sub: "Live Redux order ledger",
      icon: FiShoppingBag,
    },
    {
      label: "Gross Revenue",
      value: `$${totalRevenue.toFixed(2)}`,
      sub: `${wishlist.length} wishlisted items`,
      icon: FiDollarSign,
    },
    {
      label: "Avg Catalog Rating",
      value: avgRating,
      sub: "Across DummyJSON reviews",
      icon: FiStar,
    },
  ];

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.label}>
              <CardContent className="p-5 flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-muted-foreground">
                    {stat.label}
                  </p>
                  <p className="text-2xl font-black mt-1">{stat.value}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {stat.sub}
                  </p>
                </div>
                <div className="h-10 w-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                  <Icon className="h-5 w-5" />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Category Distribution & Low Stock Alerts */}
      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <FiLayers className="h-4 w-4 text-primary" />
              Top Categories
            </CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link to="/dashboard/products">
                Manage <FiArrowRight className="h-3.5 w-3.5" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent className="space-y-4">
            {topCategories.map(([cat, count]) => {
              const pct = items.length
                ? Math.round((count / items.length) * 100)
                : 0;
              return (
                <div key={cat} className="space-y-1.5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="capitalize font-medium">
                      {cat.replace(/-/g, " ")}
                    </span>
                    <span className="text-muted-foreground text-xs">
                      {count} products ({pct}%)
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-muted overflow-hidden">
                    <div
                      className="h-full bg-primary rounded-full"
                      style={{ width: `${Math.max(pct * 2, 8)}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <FiAlertTriangle className="h-4 w-4 text-amber-500" />
              Low Stock Alerts
            </CardTitle>
            <Badge variant="warning">{lowStockItems.length} flagged</Badge>
          </CardHeader>
          <CardContent className="space-y-3">
            {lowStockItems.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                All products are well stocked.
              </p>
            ) : (
              lowStockItems.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-3 rounded-lg border p-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={item.thumbnail}
                      alt={item.title}
                      className="h-10 w-10 rounded-md bg-muted/40 object-contain p-1 shrink-0"
                    />
                    <div className="min-w-0">
                      <Link
                        to={`/products/${item.id}`}
                        className="text-sm font-semibold hover:text-primary truncate block"
                      >
                        {item.title}
                      </Link>
                      <p className="text-xs text-muted-foreground capitalize">
                        {item.category?.replace(/-/g, " ")}
                      </p>
                    </div>
                  </div>
                  <Badge variant="warning">{item.stock} left</Badge>
                </div>
              ))
            )}
          </CardContent>
        </Card>
      </div>

      {/* Recent Catalog Table */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-base">Catalog Snapshot</CardTitle>
          <Button size="sm" variant="outline" asChild>
            <Link to="/dashboard/products">View All Products</Link>
          </Button>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Product</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Stock</TableHead>
                <TableHead className="text-right">Details</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recentProducts.map((product) => (
                <TableRow key={product.id}>
                  <TableCell className="font-medium">
                    <div className="flex items-center gap-3">
                      <img
                        src={product.thumbnail}
                        alt={product.title}
                        className="h-9 w-9 rounded-md bg-muted/40 object-contain p-1"
                      />
                      <span className="line-clamp-1">{product.title}</span>
                    </div>
                  </TableCell>
                  <TableCell className="capitalize text-muted-foreground">
                    {product.category?.replace(/-/g, " ")}
                  </TableCell>
                  <TableCell>${Number(product.price).toFixed(2)}</TableCell>
                  <TableCell>
                    <Badge
                      variant={product.stock > 10 ? "success" : "warning"}
                    >
                      {product.stock}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="sm" asChild>
                      <Link to={`/products/${product.id}`}>Inspect</Link>
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default DashboardOverview;
