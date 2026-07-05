"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Building2, MapPin, Bed, Bath, Maximize2, IndianRupee, Search, MessageSquare, X } from "lucide-react";
import { Card, CardHeader, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Modal } from "@/components/ui/Modal";
import { MOCK_PROPERTIES, MOCK_ENQUIRIES } from "@/lib/store/data";
import { formatCurrency, formatDate, cn } from "@/lib/utils";
import { toast } from "sonner";

const PROPERTY_TYPE_ICONS: Record<string, string> = {
  apartment: "🏢", villa: "🏡", office: "🏢", plot: "📐", shop: "🏪",
};

export default function PropertiesPage() {
  const [search, setSearch] = useState("");
  const [selectedProperty, setSelectedProperty] = useState<string | null>(null);
  const [enquireModal, setEnquireModal] = useState(false);
  const [enquireForm, setEnquireForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [submitting, setSubmitting] = useState(false);

  const filtered = MOCK_PROPERTIES.filter(
    (p) => p.status === "active" && (p.title.toLowerCase().includes(search.toLowerCase()) || p.location.toLowerCase().includes(search.toLowerCase()) || p.city.toLowerCase().includes(search.toLowerCase())),
  );

  const handleEnquire = () => {
    if (!enquireForm.name || !enquireForm.email) { toast.error("Name and email are required"); return; }
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      toast.success("Enquiry submitted successfully!");
      setEnquireModal(false);
      setEnquireForm({ name: "", email: "", phone: "", message: "" });
    }, 1000);
  };

  const openEnquire = (propertyId: string) => {
    setSelectedProperty(propertyId);
    setEnquireModal(true);
  };

  const selectedProp = MOCK_PROPERTIES.find((p) => p.id === selectedProperty);

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">Properties</h1>
        <p className="text-sm text-zinc-500">Browse and enquire about properties</p>
      </div>

      {/* My Enquiries */}
      <Card>
        <CardHeader>
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">My Enquiries</h2>
          <p className="text-sm text-zinc-500">{MOCK_ENQUIRIES.length} enquire{MOCK_ENQUIRIES.length !== 1 ? "ies" : "y"}</p>
        </CardHeader>
        <CardContent className="p-0">
          <div className="divide-y divide-zinc-100 dark:divide-zinc-800">
            {MOCK_ENQUIRIES.map((e) => (
              <div key={e.id} className="flex items-center justify-between px-6 py-4">
                <div>
                  <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">{e.name}</p>
                  <p className="text-xs text-zinc-500">{e.email} · {formatDate(e.createdAt)}</p>
                  {e.message && <p className="mt-1 text-xs text-zinc-400">{e.message}</p>}
                </div>
                <Badge variant="info">Sent</Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Browse Properties */}
      <div>
        <div className="mb-4 flex items-center gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
            <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search properties..." className="h-10 w-full rounded-lg border border-zinc-300 bg-white pl-10 pr-4 text-sm text-zinc-900 placeholder:text-zinc-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100" />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => (
            <motion.div key={p.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
              <Card className="overflow-hidden hover:shadow-md transition-shadow">
                <div className="relative h-44 bg-gradient-to-br from-zinc-200 to-zinc-300 dark:from-zinc-800 dark:to-zinc-700">
                  <div className="absolute inset-0 flex items-center justify-center text-4xl">
                    {PROPERTY_TYPE_ICONS[p.type] || "🏠"}
                  </div>
                  <Badge variant="success" className="absolute left-3 top-3">{p.category}</Badge>
                  <Badge variant="info" className="absolute right-3 top-3">{p.type}</Badge>
                </div>
                <CardContent className="p-4">
                  <h3 className="font-semibold text-zinc-900 dark:text-zinc-100">{p.title}</h3>
                  <p className="mt-1 flex items-center gap-1 text-xs text-zinc-500">
                    <MapPin className="h-3 w-3" />{p.location}
                  </p>
                  <div className="mt-2 flex items-center gap-3 text-xs text-zinc-600 dark:text-zinc-400">
                    {p.bedrooms && <span className="flex items-center gap-1"><Bed className="h-3 w-3" />{p.bedrooms} BHK</span>}
                    {p.bathrooms && <span className="flex items-center gap-1"><Bath className="h-3 w-3" />{p.bathrooms}</span>}
                    <span className="flex items-center gap-1"><Maximize2 className="h-3 w-3" />{p.area} sqft</span>
                  </div>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-lg font-bold text-indigo-600 dark:text-indigo-400">{formatCurrency(p.price)}</span>
                    <Button size="sm" variant="outline" onClick={() => openEnquire(p.id)} icon={<MessageSquare className="h-3.5 w-3.5" />}>Enquire</Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
          {filtered.length === 0 && (
            <div className="col-span-full flex flex-col items-center gap-2 py-12 text-zinc-400">
              <Building2 className="h-10 w-10" />
              <p className="text-sm">No properties found</p>
            </div>
          )}
        </div>
      </div>

      {/* Enquire Modal */}
      <Modal open={enquireModal} onClose={() => setEnquireModal(false)} title={selectedProp ? `Enquire: ${selectedProp.title}` : "Property Enquiry"}>
        <div className="space-y-4">
          {selectedProp && (
            <div className="rounded-lg bg-zinc-50 p-3 dark:bg-zinc-900">
              <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">{selectedProp.title}</p>
              <p className="text-xs text-zinc-500">{selectedProp.location} · {formatCurrency(selectedProp.price)}</p>
            </div>
          )}
          <Input label="Your Name" value={enquireForm.name} onChange={(e) => setEnquireForm({ ...enquireForm, name: e.target.value })} placeholder="Enter your name" />
          <Input label="Email" type="email" value={enquireForm.email} onChange={(e) => setEnquireForm({ ...enquireForm, email: e.target.value })} placeholder="Enter your email" />
          <Input label="Phone (optional)" value={enquireForm.phone} onChange={(e) => setEnquireForm({ ...enquireForm, phone: e.target.value })} placeholder="Enter your phone" />
          <Textarea label="Message (optional)" value={enquireForm.message} onChange={(e) => setEnquireForm({ ...enquireForm, message: e.target.value })} placeholder="Any specific questions?" />
          <Button onClick={handleEnquire} loading={submitting} className="w-full" icon={<MessageSquare className="h-4 w-4" />}>Send Enquiry</Button>
        </div>
      </Modal>
    </motion.div>
  );
}
