"use client";

import { motion } from "framer-motion";
import type { ChatMessage } from "@/lib/types";

interface ChatBubbleProps {
  message: ChatMessage;
  chatStyle: 'bubble' | 'flat' | 'card';
  userBubbleColor: string;
  userTextColor: string;
  assistantBubbleColor: string;
  assistantTextColor: string;
}

export default function ChatBubble({
  message,
  chatStyle,
  userBubbleColor,
  userTextColor,
  assistantBubbleColor,
  assistantTextColor,
}: ChatBubbleProps) {
  const isUser = message.role === 'user';

  const bubbleRadius = chatStyle === 'bubble'
    ? isUser ? '18px 18px 4px 18px' : '18px 18px 18px 4px'
    : chatStyle === 'card' ? '12px' : '8px';

  const shadow = chatStyle === 'card' ? '0 2px 8px rgba(0,0,0,0.15)' : 'none';

  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className={`flex ${isUser ? 'justify-end' : 'justify-start'} px-4`}
    >
      <div
        className={`max-w-[80%] px-3.5 py-2.5 text-sm leading-relaxed ${chatStyle === 'flat' ? '' : ''}`}
        style={{
          backgroundColor: isUser ? userBubbleColor : assistantBubbleColor,
          color: isUser ? userTextColor : assistantTextColor,
          borderRadius: bubbleRadius,
          boxShadow: shadow,
        }}
      >
        {message.content}
      </div>
    </motion.div>
  );
}
