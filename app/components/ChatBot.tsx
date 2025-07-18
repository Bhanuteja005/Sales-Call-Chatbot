'use client';

import { useState, useRef, useEffect } from 'react';
import { Send, User, Bot, MessageCircle, TrendingUp, Users, BarChart3, Sparkles, ArrowRight, Star } from 'lucide-react';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

const ChatBot = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isStarted, setIsStarted] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Mouse tracking for parallax effects
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ 
        x: (e.clientX / window.innerWidth) * 100, 
        y: (e.clientY / window.innerHeight) * 100 
      });
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const sendMessage = async (messageContent: string) => {
    if (!messageContent.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: messageContent,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: messageContent,
          conversationHistory: [...messages, userMessage],
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to get response');
      }

      const data = await response.json();
      
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: data.message,
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      console.error('Error sending message:', error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: 'Sorry, I encountered an error. Please try again.',
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const startConversation = () => {
    setIsStarted(true);
    // Add a slight delay for smooth transition
    setTimeout(() => {
      const welcomeMessage: Message = {
        id: Date.now().toString(),
        role: 'assistant',
        content: "Hi there! I'm Sarah from LeadMate CRM. I hope I'm not catching you at a bad time. I'm reaching out because I noticed your company might benefit from our advanced CRM solution. Could I ask what your current process looks like for managing leads and customer relationships?",
        timestamp: new Date(),
      };
      setMessages([welcomeMessage]);
    }, 500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  };

  // Landing Page
  if (!isStarted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-white via-blue-50 to-slate-50 relative overflow-hidden">
        {/* Main Content */}
        <div className="relative z-10 flex items-center justify-center min-h-screen p-3 sm:p-6">
          <div className="w-full max-w-4xl">
            {/* Hero Section */}
            <div 
              className="bg-white/80 backdrop-blur-xl rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 lg:p-12 shadow-2xl border border-blue-200/50"
              style={{
                transform: `perspective(1000px) rotateX(${(mousePosition.y - 50) * 0.05}deg) rotateY(${(mousePosition.x - 50) * 0.05}deg)`,
                transition: 'transform 0.3s ease-out'
              }}
            >
              {/* Header */}
              <div className="text-center mb-8 sm:mb-12">
                <div className="flex items-center justify-center mb-4 sm:mb-6">
                  <div className="relative">
                    <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-3 sm:p-4 rounded-full shadow-lg animate-pulse">
                      <MessageCircle className="h-8 w-8 sm:h-10 sm:w-10 text-white" />
                    </div>
                    <div className="absolute -top-2 -right-2 animate-bounce">
                      <Sparkles className="h-5 w-5 sm:h-6 sm:w-6 text-blue-500" />
                    </div>
                  </div>
                </div>
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4 bg-gradient-to-r from-blue-600 via-blue-500 to-blue-700 bg-clip-text text-transparent">
                  LeadMate CRM
                </h1>
                <p className="text-lg sm:text-xl md:text-2xl text-gray-600 mb-6 sm:mb-8 font-light px-4 sm:px-0">
                  Your AI-Powered Sales Revolution
                </p>
                <div className="w-16 sm:w-24 h-1 bg-gradient-to-r from-blue-500 to-blue-600 mx-auto rounded-full"></div>
              </div>

              {/* Features Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 md:gap-8 mb-8 sm:mb-12">
                <div className="group relative">
                  <div className="bg-gradient-to-br from-blue-50 to-blue-100 backdrop-blur-sm rounded-xl p-4 sm:p-6 border border-blue-200/50">
                    <div className="relative z-10 text-center">
                      <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-2 sm:p-3 rounded-full mx-auto mb-3 sm:mb-4 w-fit shadow-lg">
                        <TrendingUp className="h-6 w-6 sm:h-8 sm:w-8 text-white" />
                      </div>
                      <h3 className="font-bold text-gray-900 text-lg sm:text-xl mb-2">35% ROI Boost</h3>
                      <p className="text-gray-600 text-xs sm:text-sm">Average revenue increase</p>
                      <div className="mt-3 sm:mt-4 flex items-center justify-center text-blue-600">
                        <Star className="h-3 w-3 sm:h-4 sm:w-4 mr-1 fill-current" />
                        <span className="text-xs sm:text-sm">Proven Results</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="group relative">
                  <div className="bg-gradient-to-br from-blue-50 to-blue-100 backdrop-blur-sm rounded-xl p-4 sm:p-6 border border-blue-200/50">
                    <div className="relative z-10 text-center">
                      <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-2 sm:p-3 rounded-full mx-auto mb-3 sm:mb-4 w-fit shadow-lg">
                        <Users className="h-6 w-6 sm:h-8 sm:w-8 text-white" />
                      </div>
                      <h3 className="font-bold text-gray-900 text-lg sm:text-xl mb-2">10,000+ Clients</h3>
                      <p className="text-gray-600 text-xs sm:text-sm">Worldwide trust</p>
                      <div className="mt-3 sm:mt-4 flex items-center justify-center text-blue-600">
                        <Star className="h-3 w-3 sm:h-4 sm:w-4 mr-1 fill-current" />
                        <span className="text-xs sm:text-sm">Global Reach</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="group relative sm:col-span-2 md:col-span-1">
                  <div className="bg-gradient-to-br from-blue-50 to-blue-100 backdrop-blur-sm rounded-xl p-4 sm:p-6 border border-blue-200/50">
                    <div className="relative z-10 text-center">
                      <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-2 sm:p-3 rounded-full mx-auto mb-3 sm:mb-4 w-fit shadow-lg">
                        <BarChart3 className="h-6 w-6 sm:h-8 sm:w-8 text-white" />
                      </div>
                      <h3 className="font-bold text-gray-900 text-lg sm:text-xl mb-2">Real-time Analytics</h3>
                      <p className="text-gray-600 text-xs sm:text-sm">Instant insights</p>
                      <div className="mt-3 sm:mt-4 flex items-center justify-center text-blue-600">
                        <Star className="h-3 w-3 sm:h-4 sm:w-4 mr-1 fill-current" />
                        <span className="text-xs sm:text-sm">Live Data</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* CTA Section */}
              <div className="text-center">
                <p className="text-gray-600 text-base sm:text-lg mb-6 sm:mb-8 max-w-2xl mx-auto leading-relaxed px-4 sm:px-0">
                  Experience the future of sales with Sarah, our AI-powered consultant who transforms every conversation into opportunity.
                </p>
                <button
                  onClick={startConversation}
                  className="group relative inline-flex items-center gap-2 sm:gap-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white px-6 sm:px-8 lg:px-10 py-3 sm:py-4 rounded-full font-semibold text-base sm:text-lg shadow-2xl"
                >
                  <span className="relative z-10">Start Your Journey</span>
                  <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5" />
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-blue-500 rounded-full blur-lg opacity-50"></div>
                </button>
                <p className="text-gray-500 text-xs sm:text-sm mt-3 sm:mt-4 px-4 sm:px-0">
                  ✨ No commitment required • AI-powered insights • Instant results
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* CSS for floating animation */}
        <style jsx>{`
          @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-20px); }
          }
        `}</style>
      </div>
    );
  }

  // Chat Interface
  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-blue-50 to-slate-50 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        {/* Gradient Orbs */}
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full opacity-5 animate-pulse"
            style={{
              width: `${200 + i * 50}px`,
              height: `${200 + i * 50}px`,
              left: `${20 + i * 25}%`,
              top: `${20 + i * 15}%`,
              background: `radial-gradient(circle, ${
                ['#3B82F6', '#1E40AF', '#2563EB', '#1D4ED8'][i]
              }, transparent)`,
              transform: `translate(${(mousePosition.x - 50) * 0.05}px, ${(mousePosition.y - 50) * 0.05}px)`,
              transition: 'transform 0.3s ease-out',
              animationDelay: `${i * 0.5}s`,
              animationDuration: `${4 + i}s`
            }}
          />
        ))}
      </div>

      {/* Main Chat Container */}
      <div className="relative z-10 flex items-center justify-center min-h-screen p-3 sm:p-4 md:p-6">
        <div 
          className="bg-white/90 backdrop-blur-xl rounded-2xl sm:rounded-3xl shadow-2xl max-w-4xl w-full h-[85vh] sm:h-[80vh] flex flex-col border border-blue-200/50 overflow-hidden"
          style={{
            transform: `perspective(1000px) rotateX(${(mousePosition.y - 50) * 0.02}deg) rotateY(${(mousePosition.x - 50) * 0.02}deg)`,
            transition: 'transform 0.3s ease-out'
          }}
        >
          
          {/* Header */}
          <div className="relative bg-gradient-to-r from-blue-500 via-blue-600 to-blue-500 text-white p-3 sm:p-4 md:p-6 rounded-t-2xl sm:rounded-t-3xl">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-400/20 to-blue-500/20 animate-pulse"></div>
            <div className="relative z-10 flex items-center gap-2 sm:gap-3 md:gap-4">
              <div className="relative">
                <div className="bg-white/20 p-2 sm:p-3 rounded-full backdrop-blur-sm shadow-lg">
                  <Bot className="h-6 w-6 sm:h-8 sm:w-8" />
                </div>
                <div className="absolute -top-1 -right-1 w-3 h-3 sm:w-4 sm:h-4 bg-green-400 rounded-full animate-pulse border-2 border-white"></div>
              </div>
              <div className="flex-1">
                <h2 className="text-lg sm:text-xl md:text-2xl font-bold mb-1">
                  Conversation with Sarah
                </h2>
                <p className="text-blue-100 flex items-center gap-2 text-sm sm:text-base">
                  <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                  AI Sales Expert • LeadMate CRM
                </p>
              </div>
              <div className="text-right">
                <div className="text-xs sm:text-sm text-blue-200">
                  {isLoading ? 'Sarah is typing...' : 'Online'}
                </div>
              </div>
            </div>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-3 sm:p-4 md:p-6 space-y-4 sm:space-y-6" style={{
            background: 'linear-gradient(to bottom, rgba(249, 250, 251, 0.8), rgba(239, 246, 255, 0.5))',
            scrollbarWidth: 'thin',
            scrollbarColor: 'rgba(59, 130, 246, 0.3) transparent'
          }}>
            {messages.length === 0 && (
              <div className="text-center py-8 sm:py-12">
                <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-3 sm:p-4 rounded-full w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-4 animate-pulse shadow-lg">
                  <Bot className="h-6 w-6 sm:h-8 sm:w-8 text-white" />
                </div>
                <p className="text-gray-600 text-base sm:text-lg">Sarah is preparing to chat with you...</p>
              </div>
            )}
            
            {messages.map((message, index) => (
              <div
                key={message.id}
                className={`flex items-start gap-2 sm:gap-3 md:gap-4 ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                style={{
                  animation: `slideIn 0.5s ease-out ${index * 0.1}s both`,
                }}
              >
                {message.role === 'assistant' && (
                  <div className="relative flex-shrink-0">
                    <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-2 sm:p-3 rounded-full shadow-lg">
                      <Bot className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6 text-white" />
                    </div>
                    <div className="absolute -bottom-1 -right-1 w-3 h-3 sm:w-4 sm:h-4 bg-green-400 rounded-full border-2 border-white animate-pulse"></div>
                  </div>
                )}
                
                <div className={`flex-1 ${message.role === 'user' ? 'flex justify-end' : ''}`}>
                  <div
                    className={`max-w-xs sm:max-w-sm md:max-w-md px-4 sm:px-6 py-3 sm:py-4 rounded-2xl backdrop-blur-sm ${
                      message.role === 'user'
                        ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg ml-auto'
                        : 'bg-white/90 text-gray-800 border border-blue-200/50 shadow-lg'
                    }`}
                  >
                    <p className="leading-relaxed text-sm sm:text-base">{message.content}</p>
                    <p className={`text-xs mt-2 ${message.role === 'user' ? 'text-blue-100' : 'text-gray-500'}`}>
                      {message.timestamp.toLocaleTimeString()}
                    </p>
                  </div>
                </div>
                
                {message.role === 'user' && (
                  <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-2 sm:p-3 rounded-full shadow-lg flex-shrink-0">
                    <User className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6 text-white" />
                  </div>
                )}
              </div>
            ))}
            
            {/* Loading indicator */}
            {isLoading && (
              <div className="flex items-start gap-2 sm:gap-3 md:gap-4">
                <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-2 sm:p-3 rounded-full shadow-lg animate-pulse">
                  <Bot className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6 text-white" />
                </div>
                <div className="bg-white/90 px-4 sm:px-6 py-3 sm:py-4 rounded-2xl shadow-lg backdrop-blur-sm border border-blue-200/50">
                  <div className="flex items-center space-x-2">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 sm:w-3 sm:h-3 bg-gradient-to-r from-blue-400 to-blue-500 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 sm:w-3 sm:h-3 bg-gradient-to-r from-blue-400 to-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      <div className="w-2 h-2 sm:w-3 sm:h-3 bg-gradient-to-r from-blue-400 to-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                    </div>
                    <span className="text-gray-600 text-xs sm:text-sm ml-2">Sarah is thinking...</span>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-3 sm:p-4 md:p-6 bg-gradient-to-r from-white/80 to-blue-50/80 backdrop-blur-sm border-t border-blue-200/50 rounded-b-2xl sm:rounded-b-3xl">
            <form onSubmit={handleSubmit} className="flex gap-2 sm:gap-3 md:gap-4">
              <div className="flex-1 relative">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Type your message..."
                  className="w-full px-4 sm:px-5 md:px-6 py-3 sm:py-4 bg-white/90 backdrop-blur-sm border border-blue-200/50 rounded-xl sm:rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent shadow-lg text-gray-800 placeholder-gray-500 text-sm sm:text-base"
                  disabled={isLoading}
                />
                <div className="absolute inset-0 rounded-xl sm:rounded-2xl bg-gradient-to-r from-blue-400/10 to-blue-500/10 opacity-0 pointer-events-none"></div>
              </div>
              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                className="group relative px-4 sm:px-6 md:px-8 py-3 sm:py-4 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl sm:rounded-2xl disabled:opacity-50 disabled:cursor-not-allowed shadow-lg flex-shrink-0"
              >
                <span className="relative z-10 flex items-center gap-1 sm:gap-2">
                  <Send className="h-4 w-4 sm:h-5 sm:w-5" />
                  <span className="hidden sm:inline text-sm sm:text-base">Send</span>
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-blue-500 rounded-xl sm:rounded-2xl blur-lg opacity-50"></div>
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* CSS for slide-in animation */}
      <style jsx>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
};

export default ChatBot;
