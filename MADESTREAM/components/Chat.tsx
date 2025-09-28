"use client";
import { useEffect, useRef, useState } from "react";
import { Send } from "lucide-react";

export function Chat() {
  type Msg = { id: string; user: string; text: string; at: number };
  const [messages, setMessages] = useState<Msg[]>([]);
  const [text, setText] = useState("");
  const listRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const raw = localStorage.getItem("made-chat");
    if (raw) setMessages(JSON.parse(raw));
  }, []);
  useEffect(() => {
    localStorage.setItem("made-chat", JSON.stringify(messages));
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
  }, [messages]);

  const send = () => {
    if (!text.trim()) return;
    setMessages((m) => [...m, { id: crypto.randomUUID(), user: "You", text: text.trim(), at: Date.now() }]);
    setText("");
  };

  return (
    <div className="bg-surface/60 rounded-2xl border border-white/5 overflow-hidden flex flex-col h-[70vh]">
      <div className="px-4 py-3 border-b border-white/5 font-semibold tracking-tight">LIVE CHAT</div>
      <div ref={listRef} className="flex-1 overflow-y-auto space-y-3 p-3 pr-2 scrollbar-none">
        {messages.length === 0 && (<div className="text-xs text-gray-400">Be the first to say something…</div>)}
        {messages.map((m) => (
          <div key={m.id} className="flex items-start gap-2 text-sm">
            <div className="w-6 h-6 rounded-full bg-white/10" />
            <div>
              <div className="text-[12px] text-gray-400">{m.user} · {new Date(m.at).toLocaleTimeString()}</div>
              <div className="leading-snug">{m.text}</div>
            </div>
          </div>
        ))}
      </div>
      <div className="p-3 border-t border-white/5 flex items-center gap-2">
        <input
          value={text}
          onChange={(e)=>setText(e.target.value)}
          onKeyDown={(e)=>{ if(e.key==="Enter") send(); }}
          placeholder="Type your message…"
          className="flex-1 bg-black/30 border border-white/10 rounded-xl px-3 py-2 text-sm outline-none"
        />
        <button onClick={send} className="p-2 rounded-xl bg-accent hover:opacity-90">
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}