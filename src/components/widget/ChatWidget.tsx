"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send, Video, User, Bot } from "lucide-react";
import type { WidgetConfig, ChatMessage } from "@/lib/types";
import { getThemeColors } from "@/lib/theme-utils";
import ChatBubble from "./ChatBubble";
import QuickActions from "./QuickActions";
import TypingIndicator from "./TypingIndicator";

interface ChatWidgetProps {
  config: WidgetConfig;
  embedded?: boolean;
  autoPlay?: boolean;
}

const sampleConversation: { role: 'assistant' | 'user'; content: string; delayMs: number }[] = [
  { role: 'assistant', content: '', delayMs: 500 },
  { role: 'user', content: 'I was in a car accident last week', delayMs: 2500 },
  { role: 'assistant', content: "I'm sorry to hear that. Let me connect you with the right attorney. Can you tell me a bit more about what happened?", delayMs: 2000 },
  { role: 'assistant', content: 'Were there any injuries? This helps us prioritize your case.', delayMs: 2500 },
];

export default function ChatWidget({ config, embedded = false, autoPlay = true }: ChatWidgetProps) {
  const [isOpen, setIsOpen] = useState(embedded);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [conversationIndex, setConversationIndex] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const colors = getThemeColors(config);

  // Auto-play conversation
  useEffect(() => {
    if (!autoPlay || !isOpen || hasStarted) return;
    setHasStarted(true);

    const steps = sampleConversation.map((msg, i) => ({
      ...msg,
      content: i === 0 ? config.welcomeMessage : msg.content,
    }));

    let totalDelay = 0;
    const timeouts: NodeJS.Timeout[] = [];

    steps.forEach((step, index) => {
      totalDelay += step.delayMs;

      const typingTimeout = setTimeout(() => {
        if (step.role === 'assistant') setIsTyping(true);
      }, totalDelay - 800);
      timeouts.push(typingTimeout);

      const msgTimeout = setTimeout(() => {
        setIsTyping(false);
        setMessages((prev) => [
          ...prev,
          { id: `msg-${index}`, role: step.role, content: step.content, timestamp: new Date() },
        ]);
        setConversationIndex(index + 1);
      }, totalDelay);
      timeouts.push(msgTimeout);
    });

    return () => timeouts.forEach(clearTimeout);
  }, [isOpen, autoPlay, hasStarted, config.welcomeMessage]);

  // Reset on config change
  useEffect(() => {
    if (messages.length > 0) {
      setMessages([]);
      setConversationIndex(0);
      setHasStarted(false);
      setIsTyping(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [config.theme, config.primaryColor, config.firmName]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const avatarContent = config.avatarStyle === 'initials'
    ? config.firmName.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()
    : null;

  if (!embedded) {
    return (
      <>
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.9 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="fixed z-50 w-[380px] h-[520px] rounded-2xl overflow-hidden shadow-2xl"
              style={{
                [config.position === 'bottom-right' ? 'right' : 'left']: '24px',
                bottom: '88px',
                backgroundColor: colors.bg,
                border: `1px solid ${colors.border}`,
              }}
            >
              <WidgetContent
                config={config}
                colors={colors}
                messages={messages}
                isTyping={isTyping}
                avatarContent={avatarContent}
                messagesEndRef={messagesEndRef}
                onClose={() => setIsOpen(false)}
              />
            </motion.div>
          )}
        </AnimatePresence>

        <motion.button
          className="fixed z-50 w-14 h-14 rounded-full flex items-center justify-center shadow-lg cursor-pointer"
          style={{
            [config.position === 'bottom-right' ? 'right' : 'left']: '24px',
            bottom: '24px',
            backgroundColor: colors.accent,
          }}
          onClick={() => setIsOpen(!isOpen)}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          {isOpen ? <X className="w-6 h-6 text-white" /> : <MessageCircle className="w-6 h-6 text-white" />}
        </motion.button>
      </>
    );
  }

  return (
    <div className="w-full h-full rounded-2xl overflow-hidden" style={{ backgroundColor: colors.bg, border: `1px solid ${colors.border}` }}>
      <WidgetContent
        config={config}
        colors={colors}
        messages={messages}
        isTyping={isTyping}
        avatarContent={avatarContent}
        messagesEndRef={messagesEndRef}
      />
    </div>
  );
}

function WidgetContent({
  config,
  colors,
  messages,
  isTyping,
  avatarContent,
  messagesEndRef,
  onClose,
}: {
  config: WidgetConfig;
  colors: ReturnType<typeof getThemeColors>;
  messages: ChatMessage[];
  isTyping: boolean;
  avatarContent: string | null;
  messagesEndRef: React.RefObject<HTMLDivElement | null>;
  onClose?: () => void;
}) {
  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div
        className="flex items-center gap-3 px-4 py-3 shrink-0"
        style={{ backgroundColor: colors.headerBg, borderBottom: `1px solid ${colors.border}` }}
      >
        <div
          className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold shrink-0"
          style={{ backgroundColor: colors.accent, color: '#fff' }}
        >
          {avatarContent || <Bot className="w-4 h-4" />}
        </div>
        <div className="flex-1 min-w-0">
          <div className="font-semibold text-sm truncate" style={{ color: colors.text }}>{config.firmName}</div>
          <div className="text-xs flex items-center gap-1" style={{ color: colors.textMuted }}>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block" /> Online now
          </div>
        </div>
        {onClose && (
          <button onClick={onClose} className="p-1 rounded-lg transition-colors cursor-pointer" style={{ color: colors.textMuted }}>
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Video greeting */}
      {config.showVideo && (
        <div
          className="mx-4 mt-3 rounded-xl flex items-center justify-center gap-2 py-6"
          style={{ backgroundColor: colors.inputBg, border: `1px solid ${colors.border}` }}
        >
          <Video className="w-5 h-5" style={{ color: colors.accent }} />
          <span className="text-xs" style={{ color: colors.textMuted }}>Video greeting</span>
        </div>
      )}

      {/* Messages */}
      <div className="flex-1 overflow-y-auto py-3 space-y-2.5">
        {messages.map((msg) => (
          <ChatBubble
            key={msg.id}
            message={msg}
            chatStyle={config.chatStyle}
            userBubbleColor={colors.userBubble}
            userTextColor={colors.userText}
            assistantBubbleColor={colors.assistantBubble}
            assistantTextColor={colors.assistantText}
          />
        ))}
        {isTyping && (
          <div className="px-4">
            <div className="inline-block rounded-2xl py-1" style={{ backgroundColor: colors.assistantBubble }}>
              <TypingIndicator color={colors.textMuted} />
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Quick actions */}
      {config.showQuickActions && messages.length <= 1 && (
        <QuickActions
          actions={config.quickActions}
          accentColor={colors.accent}
          textColor={colors.text}
        />
      )}

      {/* Input */}
      <div className="px-4 pb-4 pt-2 shrink-0">
        <div
          className="flex items-center gap-2 rounded-xl px-4 py-2.5"
          style={{ backgroundColor: colors.inputBg, border: `1px solid ${colors.border}` }}
        >
          <input
            type="text"
            placeholder="Type your message..."
            className="flex-1 bg-transparent text-sm outline-none"
            style={{ color: colors.text }}
            readOnly
          />
          <button className="p-1 rounded-lg cursor-pointer" style={{ color: colors.accent }}>
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
