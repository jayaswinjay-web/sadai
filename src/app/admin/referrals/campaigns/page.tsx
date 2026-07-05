"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Plus, Edit3, Trash2, Target, CalendarDays } from "lucide-react";
import { toast } from "sonner";
import { Card, CardContent, CardHeader } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Modal } from "@/components/ui/Modal";
import { MOCK_CAMPAIGNS } from "@/lib/store/data";
import { formatDate } from "@/lib/utils";
import type { ReferralCampaign } from "@/types";

type CampaignForm = {
  name: string;
  description: string;
  rewardMultiplier: number;
  startDate: string;
  endDate: string;
  target: number;
};

const emptyForm: CampaignForm = { name: "", description: "", rewardMultiplier: 1, startDate: "", endDate: "", target: 0 };

export default function CampaignsPage() {
  const [campaigns, setCampaigns] = useState(MOCK_CAMPAIGNS);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<CampaignForm>(emptyForm);

  const openNew = () => {
    setEditingId(null);
    setForm(emptyForm);
    setModalOpen(true);
  };

  const openEdit = (c: ReferralCampaign) => {
    setEditingId(c.id);
    setForm({
      name: c.name,
      description: c.description || "",
      rewardMultiplier: c.rewardMultiplier,
      startDate: c.startDate.toISOString().split("T")[0],
      endDate: c.endDate.toISOString().split("T")[0],
      target: c.target,
    });
    setModalOpen(true);
  };

  const save = () => {
    if (!form.name.trim()) { toast.error("Campaign name is required"); return; }
    const campaign: ReferralCampaign = {
      id: editingId || `c${Date.now()}`,
      name: form.name,
      description: form.description,
      rewardMultiplier: form.rewardMultiplier,
      startDate: new Date(form.startDate),
      endDate: new Date(form.endDate),
      target: form.target,
      achieved: editingId ? campaigns.find((c) => c.id === editingId)?.achieved || 0 : 0,
      active: editingId ? campaigns.find((c) => c.id === editingId)?.active || false : false,
    };
    if (editingId) {
      setCampaigns((prev) => prev.map((c) => (c.id === editingId ? campaign : c)));
      toast.success("Campaign updated");
    } else {
      setCampaigns((prev) => [...prev, campaign]);
      toast.success("Campaign created");
    }
    setModalOpen(false);
  };

  const deleteCampaign = (id: string) => {
    setCampaigns((prev) => prev.filter((c) => c.id !== id));
    toast.success("Campaign deleted");
  };

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">Campaigns</h1>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">Manage referral campaigns</p>
        </div>
        <Button onClick={openNew} icon={<Plus className="h-4 w-4" />}>New Campaign</Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {campaigns.map((c) => {
          const progress = c.target > 0 ? Math.min((c.achieved / c.target) * 100, 100) : 0;
          return (
            <motion.div key={c.id} layout initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
              <Card className="p-5">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <h3 className="font-semibold text-zinc-900 dark:text-zinc-100">{c.name}</h3>
                    {c.description && <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">{c.description}</p>}
                  </div>
                  <Badge variant={c.active ? "success" : "default"}>{c.active ? "Active" : "Inactive"}</Badge>
                </div>
                <div className="mt-4 flex items-center gap-4 text-xs text-zinc-500 dark:text-zinc-400">
                  <span className="flex items-center gap-1">
                    <CalendarDays className="h-3.5 w-3.5" />
                    {formatDate(c.startDate)} - {formatDate(c.endDate)}
                  </span>
                  <span className="flex items-center gap-1">
                    <Target className="h-3.5 w-3.5" />
                    {c.achieved}/{c.target}
                  </span>
                </div>
                <div className="mt-3">
                  <div className="flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
                    <span>Progress</span>
                    <span>{Math.round(progress)}%</span>
                  </div>
                  <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 transition-all duration-500"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>
                <div className="mt-2 text-sm font-medium text-indigo-600 dark:text-indigo-400">
                  {c.rewardMultiplier}x Rewards
                </div>
                <div className="mt-4 flex gap-2">
                  <Button variant="outline" size="sm" onClick={() => openEdit(c)} icon={<Edit3 className="h-4 w-4" />}>Edit</Button>
                  <Button variant="outline" size="sm" className="text-red-500 border-red-200 dark:border-red-800" onClick={() => deleteCampaign(c.id)} icon={<Trash2 className="h-4 w-4" />}>Delete</Button>
                </div>
              </Card>
            </motion.div>
          );
        })}
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editingId ? "Edit Campaign" : "New Campaign"}>
        <div className="space-y-4">
          <Input label="Campaign Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <Textarea label="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          <div className="grid grid-cols-2 gap-4">
            <Input label="Start Date" type="date" value={form.startDate} onChange={(e) => setForm({ ...form, startDate: e.target.value })} />
            <Input label="End Date" type="date" value={form.endDate} onChange={(e) => setForm({ ...form, endDate: e.target.value })} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Input label="Reward Multiplier" type="number" min={1} step={0.5} value={form.rewardMultiplier} onChange={(e) => setForm({ ...form, rewardMultiplier: Number(e.target.value) })} />
            <Input label="Target Referrals" type="number" min={0} value={form.target} onChange={(e) => setForm({ ...form, target: Number(e.target.value) })} />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="outline" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button onClick={save}>{editingId ? "Update" : "Create"}</Button>
          </div>
        </div>
      </Modal>
    </motion.div>
  );
}
