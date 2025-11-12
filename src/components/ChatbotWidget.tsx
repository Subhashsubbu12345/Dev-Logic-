"use client";

import { useState } from "react";
import Link from "next/link";

export default function ChatbotWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<
    Array<{ id: number; text: string; sender: "user" | "bot" }>
  >([
    {
      id: 1,
      text: "Hello! I'm the Dev Logic AI assistant. How can I help you today?",
      sender: "bot",
    },
  ]);
  const [inputValue, setInputValue] = useState("");

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    // Add user message
    const userMessage = {
      id: messages.length + 1,
      text: inputValue,
      sender: "user" as const,
    };
    setMessages([...messages, userMessage]);
    setInputValue("");

    // Simulate bot response
    setTimeout(() => {
      const botMessage = {
        id: messages.length + 2,
        text: "Thank you for your message! This is a demo chatbot. Visit our Chat page for a full experience, or contact us directly for assistance.",
        sender: "bot" as const,
      };
      setMessages((prev) => [...prev, botMessage]);
    }, 1000);
  };

  return (
    <>
      {/* Chatbot Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 flex h-16 w-16 items-center justify-center rounded-full bg-brand-primary text-white shadow-soft-gold transition hover:-translate-y-1 hover:shadow-lg z-50"
        aria-label="Open chatbot"
      >
        {isOpen ? (
          <svg
            className="w-6 h-6"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <svg
            className="w-6 h-6"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
        )}
      </button>

      {/* Chatbot Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 flex h-[500px] w-96 flex-col rounded-3xl border border-slate-200 bg-white shadow-soft-lg z-50">
          {/* Header */}
          <div className="flex items-center justify-between rounded-t-3xl border-b border-slate-200 bg-brand-neutral px-5 py-4">
            <div>
              <h3 className="text-sm font-semibold text-brand-secondary">
                Dev Logic AI Assistant
              </h3>
              <p className="text-xs text-slate-500">Prototype mode · Ready to help</p>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-slate-500 transition hover:text-brand-secondary"
              aria-label="Close chatbot"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 space-y-4 overflow-y-auto bg-brand-neutral px-5 py-4">
            <div className="space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${
                    message.sender === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[80%] px-3 py-2 rounded-lg ${
                      message.sender === "user"
                          ? "bg-brand-primary text-white"
                          : "bg-white text-slate-700 border border-slate-200"
                    }`}
                  >
                    <p className="text-sm">{message.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Input Area */}
          <div className="rounded-b-3xl border-t border-slate-200 bg-white px-5 py-4">
            <form onSubmit={handleSend} className="flex gap-2">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Type your message..."
                className="flex-1 rounded-full border border-slate-300 px-4 py-2 text-sm text-slate-700 placeholder:text-slate-400 focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/30"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center rounded-full bg-brand-primary px-5 py-2 text-sm font-semibold text-white shadow-soft-gold transition hover:-translate-y-0.5 hover:shadow-lg"
              >
                Send
              </button>
            </form>
            <div className="mt-2 text-center">
              <Link
                href="/chat"
                className="text-xs font-semibold text-brand-secondary transition hover:text-brand-primary"
              >
                Open full chat page →
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

