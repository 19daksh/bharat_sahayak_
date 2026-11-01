import React, { useState, useEffect, useRef } from 'react';
import { 
  Send, 
  Sparkles, 
  ShieldAlert, 
  User, 
  Bot, 
  RefreshCw, 
  Layers, 
  CheckCircle2, 
  ExternalLink,
  ChevronRight
} from 'lucide-react';
import { Profile, Scheme, UserDocument, Application, ChatMessage } from '../types';
import { SCHEMES_DATA } from '../data/schemes';
import { evaluateEligibility } from '../lib/eligibility';
import { getChatHistory, saveChatMessage } from '../lib/supabase';
import { useTranslation } from '../lib/i18n';

interface AiAssistantProps {
  userId: string;
  profile: Profile | null;
  activeScheme: Scheme | null;
  schemes?: Scheme[];
  setActiveScheme: (scheme: Scheme) => void;
  userDocuments: UserDocument[];
  applications: Application[];
  initialPrompt?: string;
  onClearInitialPrompt?: () => void;
  onGoToTab: (tab: 'discover' | 'verify' | 'prepare' | 'apply' | 'track' | 'assistant') => void;
}

export const AiAssistant: React.FC<AiAssistantProps> = ({
  userId,
  profile,
  activeScheme,
  schemes = SCHEMES_DATA,
  setActiveScheme,
  userDocuments,
  applications,
  initialPrompt,
  onClearInitialPrompt,
  onGoToTab
}) => {
  const { language, t } = useTranslation();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isSending, setIsSending] = useState(false);
  const messagesContainerRef = useRef<HTMLDivElement>(null);

  // Load chat history
  useEffect(() => {
    async function loadChat() {
      const history = await getChatHistory(userId);
      if (history.length === 0) {
        // Welcome message
        const welcomeText = language === 'hi'
          ? `नमस्ते ${profile?.full_name || 'नागरिक'} जी! मैं आपका **भारत सहायक एआई मार्गदर्शक** हूँ।\n\nमैं आपकी प्रोफ़ाइल और सरकारी नियमों के आधार पर योजनाओं की पात्रता समझाने, आवश्यक दस्तावेजों की सूची बनाने और आवेदन प्रक्रियाओं में मदद कर सकता हूँ।\n\n*आप नीचे दिए गए त्वरित प्रश्नों में से चुन सकते हैं या अपना सवाल लिख सकते हैं।*`
          : `Hello ${profile?.full_name || 'Citizen'}! I am your **Bharat Sahayak AI Guidance Assistant**.\n\nI can explain scheme eligibility criteria, help organize mandatory documents, and guide you through official application procedures based on your verified profile.\n\n*Select a recommended question below or ask in your own words.*`;

        setMessages([{
          id: 'msg-welcome',
          user_id: userId,
          role: 'assistant',
          content: welcomeText,
          created_at: new Date().toISOString()
        }]);
      } else {
        setMessages(history);
      }
    }
    loadChat();
  }, [userId, language]);

  // Handle auto-sent initial prompt from other tabs
  useEffect(() => {
    if (initialPrompt && initialPrompt.trim()) {
      handleSendMessage(initialPrompt);
      if (onClearInitialPrompt) onClearInitialPrompt();
    }
  }, [initialPrompt]);

  // Scroll internal messages container to bottom without moving the entire browser page/window
  useEffect(() => {
    if (messagesContainerRef.current) {
      messagesContainerRef.current.scrollTop = messagesContainerRef.current.scrollHeight;
    }
  }, [messages, isSending]);

  const handleSendMessage = async (textToSend?: string) => {
    const text = textToSend || inputMessage;
    if (!text.trim() || isSending) return;

    setInputMessage('');
    setIsSending(true);

    // Add user message to UI immediately
    const userMsg: ChatMessage = {
      id: 'msg-temp-' + Date.now(),
      user_id: userId,
      role: 'user',
      content: text,
      created_at: new Date().toISOString()
    };
    setMessages(prev => [...prev, userMsg]);

    try {
      // Save user message in Supabase
      await saveChatMessage(userId, 'user', text);

      // Call server-side Gemini route
      const schemeToUse = activeScheme || schemes[0];
      const eligibilityResult = profile && schemeToUse ? evaluateEligibility(profile, schemeToUse) : null;

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          language,
          profile,
          scheme: schemeToUse,
          activeScheme: schemeToUse,
          eligibilityResult,
          userDocuments,
          applications
        })
      });

      if (!response.ok) {
        throw new Error(`Server returned ${response.status}`);
      }

      const data = await response.json();
      const assistantReply = data.reply || data.response || (
        language === 'hi' 
          ? 'वर्तमान में जानकारी सत्यापित की जा रही है। कृपया आधिकारिक पोर्टल देखें।' 
          : 'Information is currently being verified. Please visit the official portal for latest updates.'
      );

      // Save assistant reply
      await saveChatMessage(userId, 'assistant', assistantReply);

      setMessages(prev => [
        ...prev,
        {
          id: 'msg-reply-' + Date.now(),
          user_id: userId,
          role: 'assistant',
          content: assistantReply,
          created_at: new Date().toISOString()
        }
      ]);
    } catch (err) {
      console.error('Chat error:', err);
      // Fallback deterministic response grounded in loaded schemes
      const fallbackReply = language === 'hi'
        ? `योजना संबंधी जानकारी:\n\nवर्तमान में चयनित योजना **${activeScheme?.name_hi || 'राष्ट्रीय योजना'}** है। आधिकारिक आवेदन पोर्टल: ${activeScheme?.official_portal_url || 'https://india.gov.in'}। अधिक विवरण के लिए कार्य योजना टैब पर जाएं।`
        : `Guidance Summary:\n\nCurrently focused on **${activeScheme?.name_en || 'National Scheme'}**. Official submission portal: ${activeScheme?.official_portal_url || 'https://india.gov.in'}. Please navigate to Step 4 of the Action Plan tab to complete your submission.`;

      await saveChatMessage(userId, 'assistant', fallbackReply);
      setMessages(prev => [
        ...prev,
        {
          id: 'msg-fallback-' + Date.now(),
          user_id: userId,
          role: 'assistant',
          content: fallbackReply,
          created_at: new Date().toISOString()
        }
      ]);
    } finally {
      setIsSending(false);
    }
  };

  const quickQuestions = [
    t.askAboutEligibility,
    t.askAboutDocs,
    t.askAboutNextStep,
    t.askAboutTracker
  ];

  // Helper to format basic markdown lines (bold, bullet points)
  const renderFormattedContent = (content: string) => {
    return content.split('\n').map((line, idx) => {
      // Bold replacement
      const parsedLine = line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');

      if (line.startsWith('- ') || line.startsWith('* ')) {
        return (
          <li 
            key={idx} 
            className="ml-4 list-disc text-xs my-0.5 leading-relaxed"
            dangerouslySetInnerHTML={{ __html: parsedLine.replace(/^[-*]\s*/, '') }}
          />
        );
      }
      if (line.trim() === '') {
        return <div key={idx} className="h-2" />;
      }
      return (
        <p 
          key={idx} 
          className="text-xs my-1 leading-relaxed"
          dangerouslySetInnerHTML={{ __html: parsedLine }}
        />
      );
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 transition-colors">
      {/* Header */}
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Sparkles className="w-4 h-4 text-amber-500" />
            <span className="text-xs font-bold uppercase tracking-wider text-amber-900 dark:text-amber-200 bg-amber-100 dark:bg-amber-950/80 border border-amber-200 dark:border-amber-800 px-2 py-0.5 rounded">
              Civic Intelligence Agent
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-stone-900 dark:text-stone-100 tracking-tight">
            {t.assistantTitle}
          </h2>
          <p className="text-xs text-stone-600 dark:text-stone-300 max-w-2xl mt-0.5">
            {t.assistantSubtitle}
          </p>
        </div>

        {/* Active Context Scheme Selector */}
        <div className="flex items-center gap-2 bg-stone-50 dark:bg-stone-800/80 border border-stone-200 dark:border-stone-700 p-2 rounded-xl text-xs">
          <span className="text-stone-500 dark:text-stone-400 font-medium">Scheme Focus:</span>
          <select
            value={activeScheme?.id || ''}
            onChange={(e) => {
              const matched = schemes.find(s => s.id === e.target.value);
              setActiveScheme(matched || schemes[0]);
            }}
            className="font-semibold text-stone-900 dark:text-stone-100 bg-white dark:bg-stone-800 border border-stone-300 dark:border-stone-600 rounded-md px-2 py-1"
          >
            {schemes.map(s => (
              <option key={s.id} value={s.id}>
                {s.code} - {s.name_en.substring(0, 24)}...
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Safety Protocol Banner */}
      <div className="mb-6 p-3 rounded-xl bg-stone-100 dark:bg-stone-800/80 border border-stone-200 dark:border-stone-700 text-[11px] text-stone-600 dark:text-stone-300 flex items-start gap-2.5">
        <ShieldAlert className="w-4 h-4 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5" />
        <div>
          <strong className="text-stone-900 dark:text-stone-100 font-semibold">{language === 'en' ? 'Statutory Civic Safety Boundary:' : 'नागरिक सुरक्षा सीमा:'}</strong>{' '}
          {t.safetyNotice}
        </div>
      </div>

      {/* Main Chat Box */}
      <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl shadow-xs flex flex-col h-[560px] overflow-hidden">
        {/* Messages List Area */}
        <div ref={messagesContainerRef} className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 bg-stone-50/50 dark:bg-stone-950/50">
          {messages.map((msg) => {
            const isUser = msg.role === 'user';
            return (
              <div
                key={msg.id}
                className={`flex gap-3 max-w-3xl ${isUser ? 'ml-auto flex-row-reverse' : 'mr-auto'}`}
              >
                {/* Avatar */}
                <div className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${
                  isUser ? 'bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900' : 'bg-amber-500 text-stone-950 shadow-2xs'
                }`}>
                  {isUser ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                </div>

                {/* Message Bubble */}
                <div className={`p-4 rounded-2xl text-xs ${
                  isUser 
                    ? 'bg-stone-900 dark:bg-stone-800 text-white rounded-tr-xs' 
                    : 'bg-white dark:bg-stone-800/90 border border-stone-200 dark:border-stone-700 text-stone-900 dark:text-stone-100 shadow-2xs rounded-tl-xs'
                }`}>
                  {renderFormattedContent(msg.content)}
                  <span className={`block text-[9px] mt-2 font-mono ${isUser ? 'text-stone-400 dark:text-stone-400 text-right' : 'text-stone-400 dark:text-stone-400'}`}>
                    {new Date(msg.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              </div>
            );
          })}

          {isSending && (
            <div className="flex gap-3 max-w-xl mr-auto">
              <div className="w-7 h-7 rounded-full bg-amber-500 text-stone-950 flex items-center justify-center shrink-0 animate-pulse">
                <Bot className="w-4 h-4" />
              </div>
              <div className="p-3.5 bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-2xl rounded-tl-xs text-xs text-stone-600 dark:text-stone-300 flex items-center gap-2">
                <RefreshCw className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 animate-spin" />
                <span>
                  {language === 'en' ? 'Evaluating citizen parameters & formulating guidance...' : 'नागरिक मापदंडों का विश्लेषण एवं मार्गदर्शन तैयार हो रहा है...'}
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Quick Suggested Queries */}
        <div className="px-4 py-2 bg-stone-100/70 dark:bg-stone-850 dark:bg-stone-800/90 border-t border-stone-200 dark:border-stone-700 flex items-center gap-2 overflow-x-auto scrollbar-none">
          <span className="text-[10px] text-stone-500 dark:text-stone-400 font-bold uppercase tracking-wider shrink-0">
            {language === 'en' ? 'Quick Prompts:' : 'त्वरित प्रश्न:'}
          </span>
          {quickQuestions.map((q, idx) => (
            <button
              key={idx}
              onClick={() => handleSendMessage(q)}
              className="shrink-0 px-2.5 py-1 rounded-full bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 hover:border-amber-400 dark:hover:border-amber-400 text-stone-800 dark:text-stone-200 text-[11px] font-medium transition-colors cursor-pointer"
            >
              {q}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <div className="p-3 bg-white dark:bg-stone-900 border-t border-stone-200 dark:border-stone-800">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex items-center gap-2"
          >
            <input
              id="input-ai-chat-message"
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder={t.assistantPlaceholder}
              disabled={isSending}
              className="flex-1 px-4 py-2.5 bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl text-xs text-stone-900 dark:text-stone-100 placeholder-stone-400 dark:placeholder-stone-500 focus:outline-none focus:ring-2 focus:ring-stone-900 dark:focus:ring-amber-500 focus:bg-white dark:focus:bg-stone-800 transition-all"
            />
            <button
              id="btn-ai-chat-send"
              type="submit"
              disabled={isSending || !inputMessage.trim()}
              className="px-4 py-2.5 bg-stone-900 hover:bg-stone-800 dark:bg-stone-100 dark:hover:bg-white text-white dark:text-stone-900 rounded-xl text-xs font-semibold shadow-xs transition-colors cursor-pointer disabled:opacity-40 flex items-center gap-1.5"
            >
              <span>{t.send}</span>
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
