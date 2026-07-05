"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Bell, CheckCheck, Filter, Info, AlertTriangle, CheckCircle2, XCircle, Trash2 } from "lucide-react";
import { Card, CardHeader, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { MOCK_NOTIFICATIONS } from "@/lib/store/data";
import { timeAgo, cn } from "@/lib/utils";
import { toast } from "sonner";

const NOTIFICATION_ICONS: Record<string, { icon: React.ReactNode; bg: string }> = {
  success: { icon: <CheckCircle2 className="h-4 w-4" />, bg: "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400" },
  info: { icon: <Info className="h-4 w-4" />, bg: "bg-sky-100 text-sky-600 dark:bg-sky-900/30 dark:text-sky-400" },
  warning: { icon: <AlertTriangle className="h-4 w-4" />, bg: "bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400" },
  error: { icon: <XCircle className="h-4 w-4" />, bg: "bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400" },
};

const FILTERS = ["All", "info", "success", "warning", "error"] as const;

export default function NotificationsPage() {
  const [filter, setFilter] = useState<string>("All");
  const [notifications, setNotifications] = useState(MOCK_NOTIFICATIONS);

  const filtered = filter === "All" ? notifications : notifications.filter((n) => n.type === filter);
  const unreadCount = notifications.filter((n) => !n.read).length;

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    toast.success("All notifications marked as read");
  };

  const toggleRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: !n.read } : n)));
  };

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">Notifications</h1>
          <p className="text-sm text-zinc-500">{unreadCount} unread notification{unreadCount !== 1 ? "s" : ""}</p>
        </div>
        {unreadCount > 0 && (
          <Button variant="outline" onClick={markAllRead} icon={<CheckCheck className="h-4 w-4" />}>Mark All Read</Button>
        )}
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-zinc-400" />
            <div className="flex gap-1 overflow-x-auto">
              {FILTERS.map((f) => (
                <button key={f} onClick={() => setFilter(f)} className={cn(
                  "rounded-lg px-3 py-1.5 text-xs font-medium capitalize transition-colors whitespace-nowrap",
                  filter === f ? "bg-indigo-600 text-white" : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-700",
                )}>{f}</button>
              ))}
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="divide-y divide-zinc-100 dark:divide-zinc-800">
            {filtered.map((n) => {
              const style = NOTIFICATION_ICONS[n.type] || NOTIFICATION_ICONS.info;
              return (
                <button key={n.id} onClick={() => toggleRead(n.id)} className={cn(
                  "flex w-full items-start gap-3 px-6 py-4 text-left transition-colors hover:bg-zinc-50 dark:hover:bg-zinc-900/50",
                  !n.read && "bg-indigo-50/50 dark:bg-indigo-950/20",
                )}>
                  <div className={cn("mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full", style.bg)}>
                    {style.icon}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <p className={cn("text-sm", n.read ? "text-zinc-600 dark:text-zinc-400" : "font-semibold text-zinc-900 dark:text-zinc-100")}>
                        {n.title}
                      </p>
                      {!n.read && <span className="h-2 w-2 shrink-0 rounded-full bg-indigo-500" />}
                    </div>
                    <p className="text-xs text-zinc-500">{n.message}</p>
                    <p className="mt-0.5 text-[11px] text-zinc-400">{timeAgo(n.createdAt)}</p>
                  </div>
                </button>
              );
            })}
            {filtered.length === 0 && (
              <div className="flex flex-col items-center gap-2 px-6 py-12 text-zinc-400">
                <Bell className="h-10 w-10" />
                <p className="text-sm">No notifications found</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
