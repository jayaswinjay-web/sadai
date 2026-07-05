"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Shield, ShieldOff, Trash2 } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { toast } from "sonner";
import { formatDate } from "@/lib/utils";

const MOCK_CUSTOMERS: { id: string; name: string; email: string; phone?: string; role: string; status: string; referrals: number; joined: Date }[] = [
  { id: "u1", name: "Test User", email: "user@rrrnexus.com", phone: "+91 98765 43210", role: "Customer", status: "active", referrals: 15, joined: new Date("2024-06-15") },
  { id: "u2", name: "Amit Kumar", email: "amit@email.com", phone: "+91 98765 43211", role: "Customer", status: "active", referrals: 8, joined: new Date("2025-01-10") },
  { id: "u3", name: "Neha Gupta", email: "neha@email.com", phone: "+91 98765 43212", role: "Customer", status: "active", referrals: 5, joined: new Date("2025-02-15") },
  { id: "u4", name: "Rajesh Singh", email: "rajesh@email.com", phone: "+91 98765 43213", role: "Agent", status: "active", referrals: 32, joined: new Date("2024-11-01") },
  { id: "u5", name: "Priya Sharma", email: "priya@email.com", phone: "+91 98765 43214", role: "Customer", status: "suspended", referrals: 2, joined: new Date("2025-03-20") },
  { id: "u6", name: "Vikram Patel", email: "vikram@email.com", role: "Agent", status: "active", referrals: 28, joined: new Date("2024-08-05") },
  { id: "u7", name: "Sneha Reddy", email: "sneha@email.com", role: "Customer", status: "inactive", referrals: 0, joined: new Date("2025-05-01") },
  { id: "u8", name: "Admin User", email: "admin@rrrnexus.com", role: "Admin", status: "active", referrals: 0, joined: new Date("2024-01-01") },
];

export default function CustomersPage() {
  const [customers, setCustomers] = useState(MOCK_CUSTOMERS);
  const [search, setSearch] = useState("");

  const filtered = customers.filter(c => c.name.toLowerCase().includes(search.toLowerCase()) || c.email.toLowerCase().includes(search.toLowerCase()));

  const toggleStatus = (id: string) => {
    setCustomers(prev => prev.map(c => c.id === id ? { ...c, status: c.status === "active" ? "suspended" : "active" } : c));
    const c = customers.find(x => x.id === id);
    toast.success(c?.status === "active" ? "User suspended" : "User activated");
  };

  const deleteUser = (id: string) => {
    setCustomers(prev => prev.filter(c => c.id !== id));
    toast.error("User deleted");
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8"><div><h1 className="text-3xl font-bold">Customers</h1><p className="text-foreground/50 mt-1">Manage all platform users</p></div></div>
      <Card glass><CardContent>
        <Input placeholder="Search by name or email..." iconLeft={<Search className="w-4 h-4" />} value={search} onChange={e => setSearch(e.target.value)} className="mb-4" />
        <div className="overflow-x-auto">
          <table className="w-full text-sm"><thead><tr className="border-b border-white/10 text-foreground/50 text-left"><th className="pb-3 font-medium">Name</th><th className="pb-3 font-medium">Email</th><th className="pb-3 font-medium">Role</th><th className="pb-3 font-medium">Status</th><th className="pb-3 font-medium">Referrals</th><th className="pb-3 font-medium">Joined</th><th className="pb-3 font-medium">Actions</th></tr></thead><tbody>
            {filtered.map((c, i) => (
              <motion.tr key={c.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.02 }} className="border-b border-white/5 hover:bg-white/5">
                <td className="py-3"><div className="flex items-center gap-2"><div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center text-xs font-bold text-white">{c.name[0]}</div>{c.name}</div></td>
                <td className="py-3 text-foreground/50">{c.email}</td>
                <td className="py-3"><Badge variant={c.role === "Admin" ? "danger" : c.role === "Agent" ? "info" : "default"}>{c.role}</Badge></td>
                <td className="py-3"><Badge variant={c.status === "active" ? "success" : c.status === "suspended" ? "danger" : "default"}>{c.status}</Badge></td>
                <td className="py-3">{c.referrals}</td>
                <td className="py-3 text-foreground/50">{formatDate(c.joined)}</td>
                <td className="py-3"><div className="flex gap-2">
                  <Button size="sm" variant="ghost" onClick={() => toggleStatus(c.id)}>{c.status === "active" ? <ShieldOff className="w-3 h-3" /> : <Shield className="w-3 h-3" />}</Button>
                  <Button size="sm" variant="ghost" className="text-red-400" onClick={() => deleteUser(c.id)}><Trash2 className="w-3 h-3" /></Button>
                </div></td>
              </motion.tr>
            ))}
          </tbody></table>
        </div>
      </CardContent></Card>
    </div>
  );
}
function CardContent({ children }: { children: React.ReactNode }) { return <div className="p-5">{children}</div>; }
