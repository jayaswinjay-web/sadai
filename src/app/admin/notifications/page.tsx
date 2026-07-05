"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Send, History } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { toast } from "sonner";
import { formatDateTime } from "@/lib/utils";

export default function NotificationsPage() {
  const [form, setForm] = useState({ title: "", message: "", type: "info", channel: "IN_APP", audience: "all" });
  const [history, setHistory] = useState<{ id: string; title: string; channel: string; audience: string; sentAt: Date }[]>([]);

  const send = () => {
    if (!form.title || !form.message) return toast.error("Fill all fields");
    setHistory(prev => [{ id: "n" + Date.now(), title: form.title, channel: form.channel, audience: form.audience, sentAt: new Date() }, ...prev]);
    setForm({ title: "", message: "", type: "info", channel: "IN_APP", audience: "all" });
    toast.success("Notification sent!");
  };

  return (
    <div>
      <div className="mb-8"><h1 className="text-3xl font-bold">Send Notifications</h1><p className="text-foreground/50 mt-1">Compose and send notifications to users</p></div>
      <div className="grid lg:grid-cols-2 gap-8">
        <Card glass><div className="p-5 space-y-4">
          <Input label="Title" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} placeholder="Notification title" />
          <Textarea label="Message" value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} placeholder="Notification message" />
          <div className="grid grid-cols-2 gap-4">
            <div><label className="text-sm text-foreground/50 mb-1 block">Type</label><select className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-2 text-sm" value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}><option value="info">Info</option><option value="success">Success</option><option value="warning">Warning</option><option value="error">Error</option></select></div>
            <div><label className="text-sm text-foreground/50 mb-1 block">Channel</label><select className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-2 text-sm" value={form.channel} onChange={e => setForm({ ...form, channel: e.target.value })}><option value="IN_APP">In-App</option><option value="EMAIL">Email</option><option value="SMS">SMS</option><option value="WHATSAPP">WhatsApp</option><option value="PUSH">Push</option></select></div>
          </div>
          <div><label className="text-sm text-foreground/50 mb-1 block">Send To</label><select className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-2 text-sm" value={form.audience} onChange={e => setForm({ ...form, audience: e.target.value })}><option value="all">All Users</option><option value="customers">Customers</option><option value="agents">Agents</option><option value="admins">Admins</option></select></div>
          <Button className="w-full" onClick={send}><Send className="w-4 h-4" /> Send Notification</Button>
        </div></Card>

        <Card glass><div className="p-5">
          <h3 className="font-semibold mb-4 flex items-center gap-2"><History className="w-4 h-4" /> Sent History</h3>
          {history.length === 0 ? <p className="text-foreground/50 text-sm">No notifications sent yet</p> : (
            <div className="space-y-2">
              {history.map(h => (
                <motion.div key={h.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center justify-between p-3 rounded-xl bg-white/5">
                  <div><p className="text-sm font-medium">{h.title}</p><p className="text-xs text-foreground/50">To: {h.audience} • {h.channel}</p></div>
                  <span className="text-xs text-foreground/40">{formatDateTime(h.sentAt)}</span>
                </motion.div>
              ))}
            </div>
          )}
        </div></Card>
      </div>
    </div>
  );
}
