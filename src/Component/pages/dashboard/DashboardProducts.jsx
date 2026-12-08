import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import {
  FiEdit2,
  FiExternalLink,
  FiPlus,
  FiSearch,
  FiTrash2,
} from "react-icons/fi";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Select } from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  createProduct,
  deleteProduct,
  fetchCategories,
  fetchProducts,
  updateProduct,
} from "@/store/productsSlice";

const emptyForm = {
  title: "",
  category: "beauty",
  price: "",
  stock: "",
  brand: "Nexora",
  description: "",
  thumbnail: "https://dummyjson.com/image/400x400?text=Nexora+Product",
};

const DashboardProducts = () => {
  const dispatch = useDispatch();
  const { items, categories, mutationStatus } = useSelector(
    (state) => state.products,
  );

  const [query, setQuery] = useState("");
  const [catFilter, setCatFilter] = useState("all");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    if (items.length === 0) dispatch(fetchProducts({ limit: 100 }));
    if (categories.length === 0) dispatch(fetchCategories());
  }, [dispatch, items.length, categories.length]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      const matchesCat = catFilter === "all" || item.category === catFilter;
      const matchesQuery =
        !q ||
        item.title?.toLowerCase().includes(q) ||
        item.brand?.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [items, query, catFilter]);

  const openCreateModal = () => {
    setEditingId(null);
    setForm(emptyForm);
    setDialogOpen(true);
  };

  const openEditModal = (product) => {
    setEditingId(product.id);
    setForm({
      title: product.title || "",
      category: product.category || "beauty",
      price: String(product.price ?? ""),
      stock: String(product.stock ?? ""),
      brand: product.brand || "",
      description: product.description || "",
      thumbnail: product.thumbnail || emptyForm.thumbnail,
    });
    setDialogOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    const payload = {
      title: form.title.trim(),
      category: form.category,
      price: Number(form.price) || 19.99,
      stock: Number(form.stock) || 15,
      brand: form.brand.trim() || "Nexora",
      description: form.description.trim() || "Custom catalog product.",
      thumbnail: form.thumbnail.trim() || emptyForm.thumbnail,
    };

    if (editingId) {
      await dispatch(updateProduct({ id: editingId, updates: payload }));
    } else {
      await dispatch(createProduct(payload));
    }
    setDialogOpen(false);
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <CardTitle>Product Inventory ({filtered.length})</CardTitle>
            <p className="text-xs text-muted-foreground mt-1">
              Create, update, or remove products in Redux synced with
              DummyJSON.
            </p>
          </div>
          <Button onClick={openCreateModal}>
            <FiPlus className="h-4 w-4" /> Add Product
          </Button>
        </CardHeader>

        <CardContent className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter by product title or brand..."
                className="pl-9"
              />
            </div>

            <Select
              value={catFilter}
              onChange={(e) => setCatFilter(e.target.value)}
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
          </div>

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Product</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Stock</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.slice(0, 25).map((product) => (
                <TableRow key={product.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <img
                        src={product.thumbnail}
                        alt={product.title}
                        className="h-10 w-10 rounded-md bg-muted/40 object-contain p-1 shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="font-semibold text-sm line-clamp-1">
                          {product.title}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {product.brand || "Nexora"}
                        </p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="capitalize text-sm text-muted-foreground">
                    {product.category?.replace(/-/g, " ")}
                  </TableCell>
                  <TableCell className="font-semibold">
                    ${Number(product.price).toFixed(2)}
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={product.stock > 10 ? "success" : "warning"}
                    >
                      {product.stock}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="inline-flex items-center gap-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        asChild
                        title="View Details"
                      >
                        <Link to={`/products/${product.id}`}>
                          <FiExternalLink className="h-4 w-4" />
                        </Link>
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        title="Edit Product"
                        onClick={() => openEditModal(product)}
                      >
                        <FiEdit2 className="h-4 w-4" />
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        title="Delete Product"
                        className="text-destructive hover:text-destructive"
                        onClick={() => dispatch(deleteProduct(product.id))}
                      >
                        <FiTrash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Add / Edit Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent onClose={() => setDialogOpen(false)}>
          <DialogHeader>
            <DialogTitle>
              {editingId ? "Edit Product" : "Add New Product"}
            </DialogTitle>
            <DialogDescription>
              Changes update your Redux store immediately and call the DummyJSON
              endpoint.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSave} className="space-y-3.5">
            <div className="space-y-1.5">
              <Label htmlFor="prod-title">Title</Label>
              <Input
                id="prod-title"
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="Wireless Noise-Canceling Headphones"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="prod-price">Price ($)</Label>
                <Input
                  id="prod-price"
                  type="number"
                  step="0.01"
                  required
                  value={form.price}
                  onChange={(e) => setForm({ ...form, price: e.target.value })}
                  placeholder="99.99"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="prod-stock">Stock</Label>
                <Input
                  id="prod-stock"
                  type="number"
                  required
                  value={form.stock}
                  onChange={(e) => setForm({ ...form, stock: e.target.value })}
                  placeholder="25"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="prod-category">Category</Label>
                <Input
                  id="prod-category"
                  value={form.category}
                  onChange={(e) =>
                    setForm({ ...form, category: e.target.value })
                  }
                  placeholder="electronics"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="prod-brand">Brand</Label>
                <Input
                  id="prod-brand"
                  value={form.brand}
                  onChange={(e) => setForm({ ...form, brand: e.target.value })}
                  placeholder="Nexora"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="prod-desc">Description</Label>
              <Textarea
                id="prod-desc"
                rows={3}
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
                placeholder="Short product description..."
              />
            </div>

            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => setDialogOpen(false)}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={mutationStatus === "loading"}>
                {editingId ? "Save Changes" : "Create Product"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default DashboardProducts;
