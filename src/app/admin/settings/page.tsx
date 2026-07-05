"use client";
import { useState } from "react";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { toast } from "sonner";
import { Save, Settings2 } from "lucide-react";

export default function SettingsPage() {
  const [general, setGeneral] = useState({ siteName: "RRR Enterprises", siteDesc: "Refer • Reward • Repeat", email: "support@rrrnexus.com", phone: "+91 1800-123-4567" });
  const [referral, setReferral] = useState({ bonusAmount: "100", minWithdrawal: "500", maxWithdrawal: "50000" });
  const [platform, setPlatform] = useState({ maintenance: false, registration: true });

  const save = (section: string) => { toast.success(`${section} settings saved`); };

  return (
    <div>
      <div className="mb-8"><h1 className="text-3xl font-bold">Settings</h1><p className="text-foreground/50 mt-1">Configure platform settings</p></div>

      <div className="space-y-6">
        <Card glass><div className="p-5 space-y-4">
          <h3 className="font-semibold flex items-center gap-2"><Settings2 className="w-4 h-4" /> General</h3>
          <div className="grid sm:grid-cols-2 gap-4">
            <Input label="Site Name" value={general.siteName} onChange={e => setGeneral({ ...general, siteName: e.target.value })} />
            <Input label="Tagline" value={general.siteDesc} onChange={e => setGeneral({ ...general, siteDesc: e.target.value })} />
            <Input label="Support Email" value={general.email} onChange={e => setGeneral({ ...general, email: e.target.value })} />
            <Input label="Support Phone" value={general.phone} onChange={e => setGeneral({ ...general, phone: e.target.value })} />
          </div>
          <Button onClick={() => save("General")}><Save className="w-4 h-4" /> Save</Button>
        </div></Card>

        <Card glass><div className="p-5 space-y-4">
          <h3 className="font-semibold">Referral Settings</h3>
          <div className="grid sm:grid-cols-3 gap-4">
            <Input label="Bonus Amount (₹)" value={referral.bonusAmount} onChange={e => setReferral({ ...referral, bonusAmount: e.target.value })} />
            <Input label="Min Withdrawal (₹)" value={referral.minWithdrawal} onChange={e => setReferral({ ...referral, minWithdrawal: e.target.value })} />
            <Input label="Max Withdrawal (₹)" value={referral.maxWithdrawal} onChange={e => setReferral({ ...referral, maxWithdrawal: e.target.value })} />
          </div>
          <Button onClick={() => save("Referral")}><Save className="w-4 h-4" /> Save</Button>
        </div></Card>

        <Card glass><div className="p-5 space-y-4">
          <h3 className="font-semibold">Platform</h3>
          <div className="space-y-3">
            <label className="flex items-center justify-between p-3 rounded-xl bg-white/5"><span>Maintenance Mode</span>
              <button className={`w-12 h-6 rounded-full transition-colors ${platform.maintenance ? "bg-red-500" : "bg-white/20"}`} onClick={() => setPlatform({ ...platform, maintenance: !platform.maintenance })}>
                <div className={`w-5 h-5 rounded-full bg-white transition-transform ${platform.maintenance ? "translate-x-6" : "translate-x-1"}`} />
              </button>
            </label>
            <label className="flex items-center justify-between p-3 rounded-xl bg-white/5"><span>Allow Registration</span>
              <button className={`w-12 h-6 rounded-full transition-colors ${platform.registration ? "bg-emerald-500" : "bg-white/20"}`} onClick={() => setPlatform({ ...platform, registration: !platform.registration })}>
                <div className={`w-5 h-5 rounded-full bg-white transition-transform ${platform.registration ? "translate-x-6" : "translate-x-1"}`} />
              </button>
            </label>
          </div>
          <Button onClick={() => save("Platform")}><Save className="w-4 h-4" /> Save</Button>
        </div></Card>
      </div>
    </div>
  );
}
