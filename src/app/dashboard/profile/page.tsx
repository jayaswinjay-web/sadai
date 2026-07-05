"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { User, Mail, Phone, Calendar, Users, IndianRupee, Shield, Save } from "lucide-react";
import { Card, CardHeader, CardContent } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { MOCK_USER } from "@/lib/store/data";
import { formatDate, getInitials, getMembershipBenefits } from "@/lib/utils";
import { Select } from "@/components/ui/Select";
import { toast } from "sonner";

const MEMBERSHIP_LEVELS = ["Silver", "Gold", "Diamond", "Elite"];
const CURRENT_LEVEL_INDEX = MEMBERSHIP_LEVELS.indexOf(MOCK_USER.membership);

export default function ProfilePage() {
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    name: MOCK_USER.name,
    email: MOCK_USER.email,
    phone: MOCK_USER.phone || "",
    gender: (MOCK_USER as any).gender || "",
    dob: (MOCK_USER as any).dob ? formatDate((MOCK_USER as any).dob, { year: "numeric" as const, month: "2-digit" as const, day: "2-digit" as const }) : "",
  });

  const handleSave = () => {
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      toast.success("Profile updated successfully");
    }, 1000);
  };

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">Profile</h1>
        <p className="text-sm text-zinc-500">Manage your personal information</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Avatar & Membership Card */}
        <Card className="lg:col-span-1">
          <CardContent className="flex flex-col items-center p-6 text-center">
            <div className="mb-4 flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 text-2xl font-bold text-white shadow-lg">
              {getInitials(MOCK_USER.name)}
            </div>
            <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100">{MOCK_USER.name}</h2>
            <p className="text-sm text-zinc-500">{MOCK_USER.email}</p>
            <Badge variant="success" className="mt-2">{MOCK_USER.membership}</Badge>

            <div className="mt-6 w-full space-y-4 border-t border-zinc-200 pt-6 dark:border-zinc-800">
              <div className="text-left">
                <p className="text-xs font-medium text-zinc-500">Account Statistics</p>
                <div className="mt-2 space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="flex items-center gap-2 text-zinc-600 dark:text-zinc-400"><Calendar className="h-3.5 w-3.5" />Joined</span>
                    <span className="font-medium text-zinc-900 dark:text-zinc-100">{formatDate(MOCK_USER.createdAt)}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="flex items-center gap-2 text-zinc-600 dark:text-zinc-400"><Users className="h-3.5 w-3.5" />Referrals</span>
                    <span className="font-medium text-zinc-900 dark:text-zinc-100">{MOCK_USER.totalReferrals}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="flex items-center gap-2 text-zinc-600 dark:text-zinc-400"><IndianRupee className="h-3.5 w-3.5" />Earnings</span>
                    <span className="font-medium text-indigo-600 dark:text-indigo-400">₹{MOCK_USER.totalEarnings.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Edit Form */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">Edit Profile</h2>
            <p className="text-sm text-zinc-500">Update your personal details</p>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Input label="Full Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} iconLeft={<User className="h-4 w-4" />} />
              <Input label="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} iconLeft={<Mail className="h-4 w-4" />} />
              <Input label="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} iconLeft={<Phone className="h-4 w-4" />} />
              <Select label="Gender" value={form.gender} onChange={(e) => setForm({ ...form, gender: e.target.value })} options={[{ value: "", label: "Select gender" }, { value: "male", label: "Male" }, { value: "female", label: "Female" }, { value: "other", label: "Other" }]} />
              <Input label="Date of Birth" type="date" value={form.dob} onChange={(e) => setForm({ ...form, dob: e.target.value })} />
            </div>
            <div className="flex justify-end pt-2">
              <Button onClick={handleSave} loading={saving} icon={<Save className="h-4 w-4" />}>Save Changes</Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Membership Progress */}
      <Card>
        <CardHeader>
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">Membership Progress</h2>
          <p className="text-sm text-zinc-500">Your journey to the next level</p>
        </CardHeader>
        <CardContent>
          <div className="mb-6 grid grid-cols-4 gap-2">
            {MEMBERSHIP_LEVELS.map((level, i) => {
              const isUnlocked = i <= CURRENT_LEVEL_INDEX;
              const isCurrent = i === CURRENT_LEVEL_INDEX;
              return (
                <div key={level} className={`rounded-lg border p-3 text-center transition-all ${isCurrent ? "border-indigo-500 bg-indigo-50 dark:border-indigo-600 dark:bg-indigo-950/30" : isUnlocked ? "border-emerald-200 bg-emerald-50 dark:border-emerald-800 dark:bg-emerald-950/20" : "border-zinc-200 dark:border-zinc-800"}`}>
                  <div className={`mx-auto mb-1 flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold ${isUnlocked ? "bg-indigo-600 text-white" : "bg-zinc-200 text-zinc-400 dark:bg-zinc-800"}`}>
                    {getInitials(level)}
                  </div>
                  <p className={`text-sm font-semibold ${isUnlocked ? "text-zinc-900 dark:text-zinc-100" : "text-zinc-400"}`}>{level}</p>
                </div>
              );
            })}
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {getMembershipBenefits(MOCK_USER.membership).map((benefit, i) => (
              <div key={i} className="flex items-center gap-2 rounded-lg border border-zinc-200 p-3 dark:border-zinc-800">
                <Shield className="h-4 w-4 shrink-0 text-indigo-500" />
                <span className="text-sm text-zinc-700 dark:text-zinc-300">{benefit}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
