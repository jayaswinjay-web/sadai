"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { FileText, Upload, CheckCircle2, XCircle, AlertCircle, Download, Eye, Plus } from "lucide-react";
import { Card, CardHeader, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { MOCK_DOCUMENTS } from "@/lib/store/data";
import { formatDate, cn } from "@/lib/utils";
import { toast } from "sonner";

const DOC_TYPE_ICONS: Record<string, string> = {
  aadhar: "🪪", pan: "💳", bank_statement: "🏦", passport: "🛂", driving_license: "🚗", voter_id: "🗳️", others: "📄",
};

const DOC_TYPE_LABELS: Record<string, string> = {
  aadhar: "Aadhaar", pan: "PAN", bank_statement: "Bank Statement", passport: "Passport", driving_license: "Driving License", voter_id: "Voter ID", others: "Other",
};

export default function DocumentsPage() {
  const [uploading, setUploading] = useState(false);

  const handleUpload = () => {
    setUploading(true);
    setTimeout(() => {
      setUploading(false);
      toast.success("Document uploaded for verification");
    }, 1500);
  };

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">Documents</h1>
          <p className="text-sm text-zinc-500">Manage your uploaded documents</p>
        </div>
        <Button onClick={handleUpload} loading={uploading} icon={<Upload className="h-4 w-4" />}>Upload New</Button>
      </div>

      <Card>
        <CardHeader>
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">Uploaded Documents</h2>
          <p className="text-sm text-zinc-500">{MOCK_DOCUMENTS.length} document{MOCK_DOCUMENTS.length !== 1 ? "s" : ""}</p>
        </CardHeader>
        <CardContent className="p-0">
          <div className="divide-y divide-zinc-100 dark:divide-zinc-800">
            {MOCK_DOCUMENTS.map((doc) => (
              <div key={doc.id} className="flex flex-col gap-3 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-zinc-100 text-lg dark:bg-zinc-800">
                    {DOC_TYPE_ICONS[doc.type] || "📄"}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">{doc.name}</p>
                    <div className="flex items-center gap-2 text-xs text-zinc-500">
                      <Badge variant="default" className="text-[10px] px-1.5 py-0">{DOC_TYPE_LABELS[doc.type] || doc.type}</Badge>
                      <span>Uploaded {formatDate(doc.createdAt)}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {doc.verified ? (
                    <Badge variant="success" className="gap-1"><CheckCircle2 className="h-3 w-3" />Verified</Badge>
                  ) : (
                    <Badge variant="warning" className="gap-1"><AlertCircle className="h-3 w-3" />Pending</Badge>
                  )}
                  <Button variant="ghost" size="sm" icon={<Eye className="h-3.5 w-3.5" />} />
                  <Button variant="ghost" size="sm" icon={<Download className="h-3.5 w-3.5" />} />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Upload area placeholder */}
      <Card className="border-dashed">
        <CardContent className="flex flex-col items-center gap-3 py-12">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-zinc-100 dark:bg-zinc-800">
            <Upload className="h-8 w-8 text-zinc-400" />
          </div>
          <div className="text-center">
            <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">Upload a new document</p>
            <p className="text-xs text-zinc-500">PDF, JPG, PNG (max 10MB)</p>
          </div>
          <Button variant="outline" icon={<Plus className="h-4 w-4" />}>Choose File</Button>
        </CardContent>
      </Card>
    </motion.div>
  );
}
