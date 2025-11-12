"use client";

import { useState } from "react";

export default function Chat() {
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
        text: "Thank you for your message! This is a demo chatbot. In a production environment, this would connect to an AI service to provide intelligent responses.",
        sender: "bot" as const,
      };
      setMessages((prev) => [...prev, botMessage]);
    }, 1000);
  };

  return (
    <div className="py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold mb-4 text-gray-800">Dev Logic AI Chat Assistant</h1>
          <p className="text-xl text-gray-600">
            Chat with our AI assistant to get instant answers to your questions
          </p>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg shadow-lg overflow-hidden">
          {/* Chat Area */}
          <div className="h-96 overflow-y-auto p-6 bg-gray-50">
            <div className="space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${
                    message.sender === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-xs md:max-w-md px-4 py-2 rounded-lg ${
                      message.sender === "user"
                        ? "bg-blue-600 text-white"
                        : "bg-white text-gray-800 border border-gray-200"
                    }`}
                  >
                    <p className="text-sm">{message.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Input Area */}
          <form onSubmit={handleSend} className="p-4 border-t border-gray-200">
            <div className="flex gap-2">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Type your message here..."
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <button
                type="submit"
                className="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
              >
                Send
              </button>
            </div>
          </form>
        </div>

        <div className="mt-8 text-center text-gray-600">
          <p>
            <strong>Note:</strong> This is a demo chatbot interface. Connect it to your
            preferred AI service (OpenAI, Anthropic, etc.) for full functionality.
          </p>
        </div>
      </div>
    </div>
  );
}

