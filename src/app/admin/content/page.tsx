"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Megaphone, Image as ImageIcon, Trophy, Plus, Trash2 } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { MOCK_ANNOUNCEMENTS, MOCK_BANNERS, TOP_REFERRERS } from "@/lib/store/data";
import { toast } from "sonner";

export default function ContentPage() {
  const [announcements, setAnnouncements] = useState(MOCK_ANNOUNCEMENTS);
  const [banners, setBanners] = useState(MOCK_BANNERS);
  const [annForm, setAnnForm] = useState({ title: "", message: "", type: "info" });

  const addAnnouncement = () => { setAnnouncements(prev => [...prev, { ...annForm, id: "an" + Date.now(), active: true, type: annForm.type, createdAt: new Date() }]); setAnnForm({ title: "", message: "", type: "info" }); toast.success("Announcement created"); };
  const deleteAnn = (id: string) => { setAnnouncements(prev => prev.filter(a => a.id !== id)); toast.error("Announcement deleted"); };

  return (
    <div>
      <div className="mb-8"><h1 className="text-3xl font-bold">Content Management</h1><p className="text-foreground/50 mt-1">Manage announcements, banners, and leaderboard</p></div>

      <div className="grid lg:grid-cols-2 gap-8 mb-8">
        <Card glass><div className="p-5">
          <h3 className="font-semibold mb-4 flex items-center gap-2"><Megaphone className="w-4 h-4" /> Announcements</h3>
          <div className="space-y-3 mb-6">
            {announcements.map(a => (
              <div key={a.id} className="flex items-center justify-between p-3 rounded-xl bg-white/5">
                <div><p className="font-medium text-sm">{a.title}</p><p className="text-xs text-foreground/50">{a.message}</p></div>
                <div className="flex items-center gap-2"><Badge variant={a.type === "success" ? "success" : a.type === "warning" ? "warning" : "info"}>{a.type}</Badge><Button size="sm" variant="ghost" className="text-red-400" onClick={() => deleteAnn(a.id)}><Trash2 className="w-3 h-3" /></Button></div>
              </div>
            ))}
          </div>
          <div className="space-y-3 pt-4 border-t border-white/5">
            <Input placeholder="Title" value={annForm.title} onChange={e => setAnnForm({ ...annForm, title: e.target.value })} />
            <Textarea placeholder="Message" value={annForm.message} onChange={e => setAnnForm({ ...annForm, message: e.target.value })} />
            <select className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-2 text-sm" value={annForm.type} onChange={e => setAnnForm({ ...annForm, type: e.target.value })}><option value="info">Info</option><option value="success">Success</option><option value="warning">Warning</option><option value="error">Emergency</option></select>
            <Button className="w-full" onClick={addAnnouncement}><Plus className="w-4 h-4" /> Add Announcement</Button>
          </div>
        </div></Card>

        <Card glass><div className="p-5">
          <h3 className="font-semibold mb-4 flex items-center gap-2"><Trophy className="w-4 h-4" /> Top Referrers</h3>
          <div className="space-y-2">
            {TOP_REFERRERS.map(r => (
              <div key={r.rank} className="flex items-center justify-between p-2 rounded-lg bg-white/5">
                <div className="flex items-center gap-3"><span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${r.rank <= 3 ? "bg-gradient-to-br from-amber-400 to-orange-500" : "bg-white/10"}`}>{r.rank}</span><span className="text-sm">{r.name}</span></div>
                <div className="text-right"><p className="text-sm font-bold">{r.referrals}</p><p className="text-xs text-foreground/50">₹{r.earnings.toLocaleString()}</p></div>
              </div>
            ))}
          </div>
        </div></Card>
      </div>

      <Card glass><div className="p-5">
        <h3 className="font-semibold mb-4 flex items-center gap-2"><ImageIcon className="w-4 h-4" /> Banners</h3>
        <div className="grid sm:grid-cols-3 gap-4">
          {banners.map(b => (
            <div key={b.id} className="p-4 rounded-xl bg-white/5"><p className="font-medium">{b.title || "Untitled"}</p><p className="text-xs text-foreground/50">{b.subtitle}</p><Badge>{b.position}</Badge></div>
          ))}
        </div>
      </div></Card>
    </div>
  );
}
