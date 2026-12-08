import { useEffect } from "react";
import { useNavigate } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { FiArrowRight, FiTag } from "react-icons/fi";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  fetchCategories,
  fetchProducts,
  setSelectedCategory,
} from "@/store/productsSlice";

const Categories = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { categories, items, status } = useSelector((state) => state.products);

  useEffect(() => {
    if (categories.length === 0) dispatch(fetchCategories());
    if (items.length === 0) dispatch(fetchProducts({ limit: 100 }));
  }, [dispatch, categories.length, items.length]);

  const handleOpenCategory = (slug) => {
    dispatch(setSelectedCategory(slug));
    navigate("/shop");
  };

  return (
    <section className="max-w-7xl mx-auto px-5 lg:px-8 py-14">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <p className="text-primary font-semibold text-xs uppercase tracking-wider">
          Explore Nexora
        </p>
        <h1 className="text-4xl font-black mt-2">Product Categories</h1>
        <p className="text-muted-foreground mt-3">
          Browse every category available from the DummyJSON catalog and jump
          straight into filtered results.
        </p>
      </div>

      {status === "loading" && categories.length === 0 ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {Array.from({ length: 8 }).map((_, idx) => (
            <Skeleton key={idx} className="h-52 rounded-xl" />
          ))}
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat) => {
            const slug = typeof cat === "string" ? cat : cat.slug;
            const name = typeof cat === "string" ? cat : cat.name;
            const matching = items.filter((p) => p.category === slug);
            const preview = matching[0];

            return (
              <button
                key={slug}
                type="button"
                onClick={() => handleOpenCategory(slug)}
                className="text-left group cursor-pointer"
              >
                <Card className="h-full overflow-hidden transition-all hover:border-primary hover:shadow-md">
                  <CardContent className="p-5 flex flex-col justify-between h-full gap-4">
                    <div className="h-36 rounded-xl bg-muted/40 p-4 flex items-center justify-center overflow-hidden">
                      {preview?.thumbnail ? (
                        <img
                          src={preview.thumbnail}
                          alt={name}
                          className="h-full w-full object-contain group-hover:scale-105 transition-transform"
                        />
                      ) : (
                        <FiTag className="h-8 w-8 text-muted-foreground" />
                      )}
                    </div>

                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <h2 className="font-bold text-lg capitalize">{name}</h2>
                        <Badge variant="secondary">{matching.length}</Badge>
                      </div>
                      <p className="text-xs text-primary font-medium flex items-center gap-1.5 mt-2">
                        Explore Collection <FiArrowRight className="h-3.5 w-3.5" />
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </button>
            );
          })}
        </div>
      )}
    </section>
  );
};

export default Categories;
