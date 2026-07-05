"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Lock, Bell, Smartphone, Mail, Shield, LogOut, Trash2, Eye, EyeOff, Save } from "lucide-react";
import { Card, CardHeader, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { MOCK_USER } from "@/lib/store/data";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

interface ToggleProps {
  enabled: boolean;
  onChange: (v: boolean) => void;
  label: string;
  description?: string;
}

function Toggle({ enabled, onChange, label, description }: ToggleProps) {
  return (
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">{label}</p>
        {description && <p className="text-xs text-zinc-500">{description}</p>}
      </div>
      <button
        onClick={() => onChange(!enabled)}
        className={cn(
          "relative h-6 w-11 rounded-full transition-colors",
          enabled ? "bg-indigo-600" : "bg-zinc-300 dark:bg-zinc-700",
        )}
      >
        <span className={cn(
          "absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition-transform",
          enabled && "translate-x-5",
        )} />
      </button>
    </div>
  );
}

export default function SettingsPage() {
  const [passwordForm, setPasswordForm] = useState({ current: "", newPass: "", confirm: "" });
  const [showPasswords, setShowPasswords] = useState(false);
  const [saving, setSaving] = useState(false);
  const [prefs, setPrefs] = useState({ email: true, sms: false, push: true });
  const [twoFactor, setTwoFactor] = useState(MOCK_USER.twoFactorEnabled || false);

  const handleChangePassword = () => {
    if (!passwordForm.current || !passwordForm.newPass || !passwordForm.confirm) { toast.error("Please fill all password fields"); return; }
    if (passwordForm.newPass !== passwordForm.confirm) { toast.error("Passwords do not match"); return; }
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      toast.success("Password changed successfully");
      setPasswordForm({ current: "", newPass: "", confirm: "" });
    }, 1000);
  };

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">Settings</h1>
        <p className="text-sm text-zinc-500">Manage your account settings</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Change Password */}
        <Card>
          <CardHeader>
            <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">Change Password</h2>
            <p className="text-sm text-zinc-500">Update your password</p>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input label="Current Password" type={showPasswords ? "text" : "password"} value={passwordForm.current} onChange={(e) => setPasswordForm({ ...passwordForm, current: e.target.value })} iconLeft={<Lock className="h-4 w-4" />} />
            <Input label="New Password" type={showPasswords ? "text" : "password"} value={passwordForm.newPass} onChange={(e) => setPasswordForm({ ...passwordForm, newPass: e.target.value })} iconLeft={<Lock className="h-4 w-4" />} iconRight={<button onClick={() => setShowPasswords(!showPasswords)} className="text-zinc-400 hover:text-zinc-600">{showPasswords ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}</button>} />
            <Input label="Confirm New Password" type={showPasswords ? "text" : "password"} value={passwordForm.confirm} onChange={(e) => setPasswordForm({ ...passwordForm, confirm: e.target.value })} iconLeft={<Lock className="h-4 w-4" />} />
            <Button onClick={handleChangePassword} loading={saving} icon={<Save className="h-4 w-4" />}>Update Password</Button>
          </CardContent>
        </Card>

        {/* Notification Preferences */}
        <Card>
          <CardHeader>
            <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">Notification Preferences</h2>
            <p className="text-sm text-zinc-500">Choose how to be notified</p>
          </CardHeader>
          <CardContent className="space-y-4">
            <Toggle enabled={prefs.email} onChange={(v) => setPrefs({ ...prefs, email: v })} label="Email Notifications" description="Receive updates via email" />
            <Toggle enabled={prefs.sms} onChange={(v) => setPrefs({ ...prefs, sms: v })} label="SMS Notifications" description="Receive updates via SMS" />
            <Toggle enabled={prefs.push} onChange={(v) => setPrefs({ ...prefs, push: v })} label="Push Notifications" description="Receive push notifications" />
          </CardContent>
        </Card>

        {/* Two-Factor Auth */}
        <Card>
          <CardHeader>
            <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">Security</h2>
            <p className="text-sm text-zinc-500">Two-factor authentication</p>
          </CardHeader>
          <CardContent className="space-y-4">
            <Toggle enabled={twoFactor} onChange={setTwoFactor} label="Two-Factor Authentication" description="Add an extra layer of security" />
            {twoFactor && (
              <div className="rounded-lg bg-indigo-50 p-3 text-sm text-indigo-700 dark:bg-indigo-950/30 dark:text-indigo-400">
                Two-factor authentication is enabled. Use an authenticator app or SMS codes.
              </div>
            )}
          </CardContent>
        </Card>

        {/* Account Actions */}
        <Card>
          <CardHeader>
            <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">Account Actions</h2>
            <p className="text-sm text-zinc-500">Dangerous actions</p>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button variant="secondary" icon={<LogOut className="h-4 w-4" />} className="w-full justify-start">Log Out</Button>
            <Button variant="danger" icon={<Trash2 className="h-4 w-4" />} className="w-full justify-start">Delete Account</Button>
          </CardContent>
        </Card>
      </div>
    </motion.div>
  );
}
