"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Gift, Search, Filter, ShoppingCart, Zap, Star, ArrowRight, Smartphone, Laptop, Ticket, Plane, Shirt, Coffee } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card, CardHeader, CardContent, CardFooter } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Badge } from "@/components/ui/Badge";
import { MOCK_REWARDS } from "@/lib/store/data";
import { formatCurrency } from "@/lib/utils";
import { toast } from "sonner";

const categoryIcons: Record<string, typeof Gift> = {
  "Gift Cards": Gift, "Movies": Ticket, "Food": Coffee, "Dining": Coffee, "Fashion": Shirt, "Travel": Plane, "Electronics": Laptop,
};

const categories = Array.from(new Set(MOCK_REWARDS.map((r) => r.category)));

export default function RewardsPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    return MOCK_REWARDS.filter((r) => {
      const matchesCategory = activeCategory === "All" || r.category === activeCategory;
      const matchesSearch = !search || r.name.toLowerCase().includes(search.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, search]);

  const handleRedeem = (name: string) => {
    toast.success(`${name} added to cart! Proceed to checkout.`);
  };

  return (
    <>
      <section className="relative pt-32 pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              Rewards <span className="gradient-text">Catalog</span>
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
              Redeem your points for amazing rewards.
            </p>
          </motion.div>

          {/* Points Balance */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="mx-auto mt-8 max-w-md"
          >
            <div className="rounded-xl border bg-gradient-to-r from-violet-500/5 via-indigo-500/5 to-purple-500/5 p-6 text-center">
              <p className="text-sm text-muted-foreground">Your Points Balance</p>
              <p className="text-4xl font-bold gradient-text">3,250</p>
              <p className="mt-1 text-xs text-muted-foreground">≈ ₹3,250 value</p>
            </div>
          </motion.div>

          {/* Search & Filter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-8 space-y-4"
          >
            <div className="flex gap-4">
              <div className="flex-1">
                <Input
                  placeholder="Search rewards..."
                  iconLeft={<Search className="h-4 w-4" />}
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
              <Button variant="outline" icon={<Filter className="h-4 w-4" />}>
                Filter
              </Button>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setActiveCategory("All")}
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition-all ${
                  activeCategory === "All"
                    ? "bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-lg"
                    : "border bg-card text-muted-foreground hover:border-violet-500/30"
                }`}
              >
                All
              </button>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-full px-4 py-1.5 text-sm font-medium transition-all ${
                    activeCategory === cat
                      ? "bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-lg"
                      : "border bg-card text-muted-foreground hover:border-violet-500/30"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Grid */}
      <section className="pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {filtered.length === 0 ? (
            <p className="py-12 text-center text-muted-foreground">No rewards found matching your search.</p>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filtered.map((reward, i) => {
                const CatIcon = categoryIcons[reward.category] || Gift;
                return (
                  <motion.div
                    key={reward.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <Card className="group h-full transition-all hover:shadow-xl hover:-translate-y-1">
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500/10 to-indigo-500/10 text-violet-600 dark:text-violet-400">
                            <CatIcon className="h-5 w-5" />
                          </div>
                          <Badge variant="info">{reward.category}</Badge>
                        </div>
                        <h3 className="mt-3 font-semibold">{reward.name}</h3>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-muted-foreground">Points needed</span>
                            <span className="font-bold text-violet-600 dark:text-violet-400">{reward.points.toLocaleString()}</span>
                          </div>
                          {reward.price && (
                            <div className="flex items-center justify-between text-sm">
                              <span className="text-muted-foreground">Market value</span>
                              <span className="font-medium">{formatCurrency(reward.price)}</span>
                            </div>
                          )}
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-muted-foreground">Stock</span>
                            <span className={`font-medium ${reward.stock < 10 ? "text-red-500" : "text-emerald-500"}`}>
                              {reward.stock} left
                            </span>
                          </div>
                        </div>
                      </CardContent>
                      <CardFooter>
                        <Button
                          className="w-full"
                          size="sm"
                          icon={<ShoppingCart className="h-4 w-4" />}
                          onClick={() => handleRedeem(reward.name)}
                        >
                          Redeem
                        </Button>
                      </CardFooter>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
