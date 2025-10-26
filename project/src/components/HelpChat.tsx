import { useState } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';

export default function HelpChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'bot', text: 'Hi! How can I help you today?' }
  ]);
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (!input.trim()) return;

    setMessages([...messages, { role: 'user', text: input }]);

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          role: 'bot',
          text: 'Thanks for your message! Our team will get back to you soon. In the meantime, check out our FAQ section.'
        }
      ]);
    }, 800);

    setInput('');
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 w-14 h-14 rounded-full shadow-lg flex items-center justify-center text-white transition-transform hover:scale-110 z-50"
        style={{ backgroundColor: '#2F8F4E' }}
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
      </button>

      {isOpen && (
        <div className="fixed bottom-24 right-6 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl z-50 flex flex-col max-h-[500px]">
          <div className="p-4 rounded-t-2xl text-white" style={{ backgroundColor: '#2F8F4E' }}>
            <h3 className="font-semibold text-lg">NutriLink Support</h3>
            <p className="text-sm opacity-90">We're here to help</p>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[75%] px-4 py-2 rounded-2xl ${
                    msg.role === 'user'
                      ? 'text-white'
                      : 'text-gray-800'
                  }`}
                  style={{
                    backgroundColor: msg.role === 'user' ? '#2F8F4E' : '#F3F4F6'
                  }}
                >
                  <p className="text-sm">{msg.text}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 border-t">
            <div className="flex space-x-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Type your message..."
                className="flex-1 px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2"
                style={{ focusRingColor: '#2F8F4E' }}
              />
              <button
                onClick={handleSend}
                className="p-2 rounded-xl text-white transition-transform hover:scale-105"
                style={{ backgroundColor: '#2F8F4E' }}
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
