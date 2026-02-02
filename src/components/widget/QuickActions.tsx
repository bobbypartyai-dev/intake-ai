"use client";

import { motion } from "framer-motion";

interface QuickActionsProps {
  actions: string[];
  accentColor: string;
  textColor: string;
  onAction?: (action: string) => void;
}

export default function QuickActions({ actions, accentColor, textColor, onAction }: QuickActionsProps) {
  return (
    <div className="flex flex-wrap gap-2 px-4 pb-3">
      {actions.map((action, i) => (
        <motion.button
          key={action}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 + i * 0.1 }}
          onClick={() => onAction?.(action)}
          className="text-xs px-3 py-1.5 rounded-full border cursor-pointer transition-all duration-200"
          style={{
            borderColor: accentColor + '40',
            color: textColor,
            backgroundColor: accentColor + '10',
          }}
          whileHover={{ scale: 1.05, backgroundColor: accentColor + '25' }}
          whileTap={{ scale: 0.95 }}
        >
          {action}
        </motion.button>
      ))}
    </div>
  );
}
