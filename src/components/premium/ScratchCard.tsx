"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Ticket, RefreshCw, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const PRIZES = [10, 20, 50, 100, 200, "Try Again"] as const;

function shuffleArray<T>(arr: readonly T[]): T[] {
  const shuffled = [...arr];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

interface ScratchCardProps {
  onPrizeWon?: (points: number) => void;
}

export default function ScratchCard({ onPrizeWon }: ScratchCardProps) {
  const [attempts, setAttempts] = useState(3);
  const [revealed, setRevealed] = useState<boolean[]>([]);
  const [prizes, setPrizes] = useState<(typeof PRIZES)[number][]>(() => shuffleArray(PRIZES).slice(0, 3));
  const [scratching, setScratching] = useState<number | null>(null);

  const scratch = useCallback((index: number) => {
    if (revealed[index] || scratching !== null) return;
    if (attempts <= 0) { toast.error("No attempts left!"); return; }

    setScratching(index);

    setTimeout(() => {
      const prize = prizes[index];
      setRevealed((prev) => { const n = [...prev]; n[index] = true; return n; });
      setAttempts((a) => a - 1);
      setScratching(null);

      if (prize === "Try Again") {
        toast.info("Try again next time!");
      } else {
        toast.success(`You won ${prize} points!`);
        onPrizeWon?.(prize);
      }
    }, 800);
  }, [revealed, scratching, attempts, prizes, onPrizeWon]);

  const reset = useCallback(() => {
    setPrizes(shuffleArray(PRIZES).slice(0, 3));
    setRevealed([]);
    setAttempts(3);
    setScratching(null);
    toast.info("New cards ready!");
  }, []);

  return (
    <div className="w-full">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
            Scratch Cards
          </h3>
          <p className="text-xs text-zinc-500">
            {attempts} attempt{attempts !== 1 ? "s" : ""} remaining
          </p>
        </div>
        <div className="flex items-center gap-1.5">
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className={cn(
                "h-3 w-3 rounded-full border-2 transition-colors",
                i < attempts
                  ? "border-indigo-500 bg-indigo-500"
                  : "border-zinc-300 bg-transparent dark:border-zinc-600",
              )}
            />
          ))}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3">
        {prizes.map((prize, i) => (
          <motion.button
            key={i}
            whileHover={revealed[i] ? undefined : { scale: 1.03 }}
            whileTap={revealed[i] ? undefined : { scale: 0.97 }}
            onClick={() => scratch(i)}
            disabled={revealed[i] || scratching !== null || attempts <= 0}
            className={cn(
              "relative flex aspect-[3/4] w-full flex-col items-center justify-center overflow-hidden rounded-xl border text-center transition-all",
              revealed[i]
                ? "border-emerald-200 bg-emerald-50 dark:border-emerald-900 dark:bg-emerald-950/30"
                : "cursor-pointer border-zinc-200 bg-gradient-to-br from-zinc-50 to-zinc-100 hover:border-indigo-300 hover:shadow-md dark:border-zinc-800 dark:from-zinc-900 dark:to-zinc-800 dark:hover:border-indigo-600",
              scratching === i && "animate-pulse",
            )}
          >
            <AnimatePresence mode="wait">
              {revealed[i] ? (
                <motion.div
                  key="revealed"
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: "spring", damping: 15, stiffness: 200 }}
                  className="flex flex-col items-center gap-1"
                >
                  {prize === "Try Again" ? (
                    <X className="h-6 w-6 text-zinc-400" />
                  ) : (
                    <>
                      <Sparkles className="h-5 w-5 text-amber-500" />
                      <span className="text-lg font-extrabold text-emerald-600 dark:text-emerald-400">
                        {prize}
                      </span>
                      <span className="text-[10px] font-medium text-emerald-500">pts</span>
                    </>
                  )}
                </motion.div>
              ) : (
                <motion.div
                  key="hidden"
                  exit={{ scale: 0, rotate: 180 }}
                  className="flex flex-col items-center gap-1"
                >
                  <Ticket className="h-6 w-6 text-zinc-400 dark:text-zinc-500" />
                  <span className="text-[10px] font-medium text-zinc-400">Scratch</span>
                  <span className="text-[10px] font-medium text-zinc-300">to reveal</span>
                </motion.div>
              )}
            </AnimatePresence>

            {!revealed[i] && (
              <div className="absolute inset-0 bg-gradient-to-t from-white/40 to-transparent dark:from-black/40" />
            )}
          </motion.button>
        ))}
      </div>

      {revealed.filter(Boolean).length === 3 && attempts === 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4"
        >
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={reset}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-zinc-200 py-2.5 text-sm font-semibold text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-900"
          >
            <RefreshCw className="h-4 w-4" />
            Get New Cards
          </motion.button>
        </motion.div>
      )}
    </div>
  );
}
