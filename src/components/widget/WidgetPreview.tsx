"use client";

import { motion } from "framer-motion";
import type { WidgetConfig } from "@/lib/types";
import ChatWidget from "./ChatWidget";

interface WidgetPreviewProps {
  config: WidgetConfig;
}

export default function WidgetPreview({ config }: WidgetPreviewProps) {
  return (
    <motion.div
      className="relative w-full rounded-2xl overflow-hidden"
      style={{ height: '580px' }}
      layout
    >
      {/* Mock website background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-900">
        {/* Fake navbar */}
        <div className="h-12 bg-white/80 dark:bg-slate-800/80 backdrop-blur border-b border-slate-200 dark:border-slate-700 flex items-center px-4 gap-3">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-400" />
            <div className="w-3 h-3 rounded-full bg-yellow-400" />
            <div className="w-3 h-3 rounded-full bg-green-400" />
          </div>
          <div className="flex-1 mx-4">
            <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-lg max-w-sm mx-auto flex items-center justify-center">
              <span className="text-[10px] text-slate-400">{config.firmName.toLowerCase().replace(/\s+/g, '')}.com</span>
            </div>
          </div>
        </div>

        {/* Fake page content */}
        <div className="p-6 space-y-4">
          <div className="h-6 bg-slate-300/50 dark:bg-slate-700/50 rounded w-3/4" />
          <div className="h-4 bg-slate-300/30 dark:bg-slate-700/30 rounded w-full" />
          <div className="h-4 bg-slate-300/30 dark:bg-slate-700/30 rounded w-5/6" />
          <div className="mt-6 grid grid-cols-2 gap-3">
            <div className="h-20 bg-slate-300/30 dark:bg-slate-700/30 rounded-lg" />
            <div className="h-20 bg-slate-300/30 dark:bg-slate-700/30 rounded-lg" />
          </div>
          <div className="h-4 bg-slate-300/20 dark:bg-slate-700/20 rounded w-2/3 mt-4" />
          <div className="h-4 bg-slate-300/20 dark:bg-slate-700/20 rounded w-3/4" />
        </div>
      </div>

      {/* Chat widget embedded in the preview */}
      <div
        className="absolute w-[340px] bottom-3"
        style={{
          [config.position === 'bottom-right' ? 'right' : 'left']: '12px',
          height: '460px',
        }}
      >
        <ChatWidget config={config} embedded autoPlay />
      </div>
    </motion.div>
  );
}
