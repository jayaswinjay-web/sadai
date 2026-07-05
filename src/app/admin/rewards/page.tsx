"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Plus, Edit3, Trash2, Search } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Modal } from "@/components/ui/Modal";
import { MOCK_REWARDS } from "@/lib/store/data";
import { toast } from "sonner";

export default function AdminRewardsPage() {
  const [rewards, setRewards] = useState(MOCK_REWARDS);
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState<{ open: boolean; edit?: any }>({ open: false });
  const [form, setForm] = useState({ name: "", category: "", points: 0, stock: 0, price: 0 });

  const filtered = rewards.filter(r => r.name.toLowerCase().includes(search.toLowerCase()));

  const save = () => {
    if (modal.edit) { setRewards(prev => prev.map(r => r.id === modal.edit.id ? { ...r, ...form } : r)); toast.success("Reward updated"); }
    else { setRewards(prev => [...prev, { id: "p" + Date.now(), name: form.name, category: form.category, points: form.points, stock: form.stock, price: form.price, active: true, description: "" } as any]); toast.success("Reward created"); }
    setModal({ open: false });
  };

  const remove = (id: string) => { setRewards(prev => prev.filter(r => r.id !== id)); toast.error("Reward deleted"); };

  return (
    <div>
      <div className="flex items-center justify-between mb-8"><div><h1 className="text-3xl font-bold">Rewards Catalog</h1><p className="text-foreground/50 mt-1">Manage reward products</p></div>
        <Button onClick={() => { setForm({ name: "", category: "", points: 0, stock: 0, price: 0 }); setModal({ open: true }); }}><Plus className="w-4 h-4" /> Add Reward</Button>
      </div>
      <Input placeholder="Search rewards..." iconLeft={<Search className="w-4 h-4" />} value={search} onChange={e => setSearch(e.target.value)} className="mb-6" />
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filtered.map((r, i) => (
          <motion.div key={r.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.03 }}>
            <Card glass><div className="p-5">
              <div className="w-full h-32 rounded-xl bg-gradient-to-br from-violet-500/20 to-purple-600/20 flex items-center justify-center mb-3"><span className="text-3xl">🎁</span></div>
              <h4 className="font-semibold">{r.name}</h4>
              <Badge>{r.category}</Badge>
              <div className="flex items-center justify-between mt-3"><span className="text-lg font-bold gradient-text">{r.points.toLocaleString()} pts</span><span className="text-xs text-foreground/50">Stock: {r.stock}</span></div>
              {r.price && <p className="text-xs text-foreground/50 mt-1">Value: ₹{r.price}</p>}
              <div className="flex gap-2 mt-3 pt-3 border-t border-white/5">
                <Button size="sm" variant="outline" className="flex-1" onClick={() => { setForm({ name: r.name, category: r.category, points: r.points, stock: r.stock, price: r.price || 0 }); setModal({ open: true, edit: r }); }}><Edit3 className="w-3 h-3" /> Edit</Button>
                <Button size="sm" variant="ghost" className="text-red-400" onClick={() => remove(r.id)}><Trash2 className="w-3 h-3" /></Button>
              </div>
            </div></Card>
          </motion.div>
        ))}
      </div>
      <Modal open={modal.open} onClose={() => setModal({ open: false })} title={modal.edit ? "Edit Reward" : "Add Reward"}>
        <div className="space-y-4"><Input label="Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} /><Input label="Category" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} />
          <Input label="Points" type="number" value={form.points} onChange={e => setForm({ ...form, points: +e.target.value })} />
          <Input label="Stock" type="number" value={form.stock} onChange={e => setForm({ ...form, stock: +e.target.value })} />
          <Input label="Price (₹)" type="number" value={form.price} onChange={e => setForm({ ...form, price: +e.target.value })} />
          <Button className="w-full" onClick={save}>{modal.edit ? "Update" : "Create"} Reward</Button>
        </div>
      </Modal>
    </div>
  );
}

