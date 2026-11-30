import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FiCpu, FiSend, FiX, FiMessageCircle } from 'react-icons/fi';
import { getAssistantReply, getChatSuggestions } from '../../data/chatBot';

function makeId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

const WELCOME = {
  id: 'welcome',
  role: 'assistant',
  text: 'Hi — I’m the DreamHouse AI assistant. Ask about fractional investing, NFT shares, AI scores, 3D tours, or wallets.',
};

function AIChatbot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [messages, setMessages] = useState([WELCOME]);
  const listRef = useRef(null);
  const suggestions = getChatSuggestions();

  useEffect(() => {
    if (!listRef.current) return;
    listRef.current.scrollTop = listRef.current.scrollHeight;
  }, [messages, typing, open]);

  const send = (raw) => {
    const text = (raw ?? input).trim();
    if (!text || typing) return;

    const userMsg = { id: makeId(), role: 'user', text };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setTyping(true);

    window.setTimeout(() => {
      const reply = getAssistantReply(text);
      setMessages((prev) => [
        ...prev,
        { id: makeId(), role: 'assistant', text: reply },
      ]);
      setTyping(false);
    }, 450 + Math.min(text.length * 12, 700));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    send();
  };

  return (
    <div className="pointer-events-none fixed bottom-5 right-5 z-[80] flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.22 }}
            className="pointer-events-auto flex h-[min(560px,70vh)] w-[min(100vw-2rem,380px)] flex-col overflow-hidden rounded-2xl border border-cyan/25 bg-ink-950/95 shadow-glow backdrop-blur-xl"
          >
            <div className="flex items-center justify-between border-b border-white/10 bg-gradient-to-r from-cyan/10 via-transparent to-violet/10 px-4 py-3">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-cyan/30 bg-cyan-soft text-cyan">
                  <FiCpu size={16} />
                </span>
                <div>
                  <p className="font-display text-sm font-semibold text-white">
                    DreamHouse AI
                  </p>
                  <p className="text-[10px] uppercase tracking-[0.16em] text-ink-500">
                    Investment assistant
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-lg p-2 text-ink-400 transition-colors hover:bg-white/5 hover:text-white"
                aria-label="Close chat"
              >
                <FiX size={18} />
              </button>
            </div>

            <div
              ref={listRef}
              className="flex-1 space-y-3 overflow-y-auto px-4 py-4"
            >
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                      msg.role === 'user'
                        ? 'rounded-br-md bg-cta-gradient text-white'
                        : 'rounded-bl-md border border-white/10 bg-white/5 text-ink-200'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}

              {typing && (
                <div className="flex justify-start">
                  <div className="rounded-2xl rounded-bl-md border border-white/10 bg-white/5 px-3.5 py-3 text-ink-400">
                    <span className="inline-flex gap-1">
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan" />
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan [animation-delay:150ms]" />
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan [animation-delay:300ms]" />
                    </span>
                  </div>
                </div>
              )}
            </div>

            <div className="border-t border-white/10 px-3 pb-2 pt-3">
              <div className="mb-2 flex gap-2 overflow-x-auto pb-1">
                {suggestions.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => send(s)}
                    className="shrink-0 rounded-full border border-white/10 bg-ink-900/80 px-2.5 py-1 text-[11px] text-ink-300 transition-colors hover:border-cyan/40 hover:text-cyan"
                  >
                    {s}
                  </button>
                ))}
              </div>
              <form onSubmit={onSubmit} className="flex items-center gap-2 pb-1">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about investing, NFTs, AI…"
                  className="input flex-1 !py-2.5"
                  aria-label="Chat message"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || typing}
                  className="btn !px-3 !py-2.5 disabled:cursor-not-allowed disabled:opacity-40"
                  aria-label="Send"
                >
                  <FiSend size={16} />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="pointer-events-auto flex h-14 w-14 items-center justify-center rounded-full border border-cyan/40 bg-cta-gradient text-white shadow-glow transition-transform hover:brightness-110"
        whileTap={{ scale: 0.94 }}
        aria-label={open ? 'Close DreamHouse AI chat' : 'Open DreamHouse AI chat'}
      >
        {open ? <FiX size={22} /> : <FiMessageCircle size={22} />}
      </motion.button>
    </div>
  );
}

export default AIChatbot;
