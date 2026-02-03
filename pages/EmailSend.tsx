
import React, { useState, useEffect, useRef } from 'react';
import { Campaign, CampaignState } from '../types';
import { 
  Send, 
  Sparkles, 
  SendHorizontal, 
  AlertCircle, 
  RefreshCw, 
  CheckCircle2, 
  X, 
  ChevronRight, 
  Users,
  Target,
  Mail,
  Paperclip,
  Bold,
  Italic,
  List,
  Link,
  FileText,
  UserPlus
} from 'lucide-react';
import { GoogleGenAI, Type } from "@google/genai";

interface EmailSendProps {
  campaigns: Campaign[];
  setCampaigns: React.Dispatch<React.SetStateAction<Campaign[]>>;
}

const EmailSend: React.FC<EmailSendProps> = ({ campaigns, setCampaigns }) => {
  // Single Email Send State
  const [singleTo, setSingleTo] = useState('');
  const [singleName, setSingleName] = useState('');
  const [singleSubject, setSingleSubject] = useState('');
  const [singleBody, setSingleBody] = useState('');
  const [attachments, setAttachments] = useState<{name: string, size: string}[]>([]);
  const attachmentInputRef = useRef<HTMLInputElement>(null);

  // Campaign Email Send State
  const [selectedCampaignId, setSelectedCampaignId] = useState(campaigns[0]?.id || '');
  const [campaignSubject, setCampaignSubject] = useState('');
  const [campaignContent, setCampaignContent] = useState('');
  
  // Shared States
  const [isGenerating, setIsGenerating] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error', message: string } | null>(null);

  useEffect(() => {
    if (!selectedCampaignId && campaigns.length > 0) {
      setSelectedCampaignId(campaigns[0].id);
    }
  }, [campaigns, selectedCampaignId]);

  const activeCampaign = campaigns.find(c => c.id === selectedCampaignId);

  const generateAIContent = async (mode: 'single' | 'campaign') => {
    setIsGenerating(true);
    setStatus(null);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const context = mode === 'single' 
        ? `A 1-to-1 professional message to ${singleName || 'a prospect'}`
        : `A high-converting outreach email for the "${activeCampaign?.name}" campaign`;

      const prompt = `Act as an expert email marketer. Write a professional email.
      Context: ${context}.
      Personalization: Use {{Name}} as a placeholder.
      Format the response as JSON with "subject" and "body" fields.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              subject: { type: Type.STRING },
              body: { type: Type.STRING },
            },
            required: ['subject', 'body'],
          },
        }
      });

      const result = JSON.parse(response.text || '{}');
      if (mode === 'single') {
        setSingleSubject(result.subject || '');
        setSingleBody(result.body || '');
      } else {
        setCampaignSubject(result.subject || '');
        setCampaignContent(result.body || '');
      }
    } catch (error) {
      console.error("AI Error:", error);
      setStatus({ type: 'error', message: 'AI drafting failed. Please check your connection.' });
    } finally {
      setIsGenerating(false);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type === 'application/pdf') {
      setAttachments([...attachments, { name: file.name, size: (file.size / 1024).toFixed(1) + ' KB' }]);
    }
  };

  const handleSend = (mode: 'single' | 'campaign') => {
    setIsSending(true);
    setStatus(null);
    setTimeout(() => {
      if (mode === 'campaign' && activeCampaign) {
        setCampaigns(prev => prev.map(c => c.id === activeCampaign.id ? { ...c, state: CampaignState.RUNNING, sent: c.leads.length } : c));
      }
      setIsSending(false);
      setStatus({ 
        type: 'success', 
        message: mode === 'single' ? 'Email sent successfully!' : `Campaign "${activeCampaign?.name}" launched!` 
      });
      if (mode === 'single') {
        setSingleTo(''); setSingleName(''); setSingleSubject(''); setSingleBody(''); setAttachments([]);
      } else {
        setCampaignSubject(''); setCampaignContent('');
      }
    }, 1500);
  };

  return (
    <div className="space-y-12 animate-in fade-in duration-700">
      
      {/* 1. SINGLE EMAIL SEND SECTION (Manual Outreach) */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <UserPlus className="w-4 h-4 text-white" />
            </div>
            <h2 className="text-xl font-bold text-slate-800">Quick Direct Send</h2>
          </div>
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest bg-slate-100 px-2 py-1 rounded">1-to-1 Outreach</span>
        </div>

        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-3">
          {/* Main Form Area */}
          <div className="lg:col-span-2 p-8 space-y-6 border-r border-slate-100">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 uppercase">To Email Address</label>
                <input 
                  type="email" 
                  value={singleTo}
                  onChange={(e) => setSingleTo(e.target.value)}
                  placeholder="client@company.com"
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 transition-all outline-none"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 uppercase">Recipient Name (Optional)</label>
                <input 
                  type="text" 
                  value={singleName}
                  onChange={(e) => setSingleName(e.target.value)}
                  placeholder="John Doe"
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 transition-all outline-none"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between">
                <label className="text-xs font-bold text-slate-500 uppercase">Subject</label>
                <span className={`text-[10px] font-bold ${singleSubject.length > 60 ? 'text-orange-500' : 'text-slate-400'}`}>
                  {singleSubject.length} / 80 characters
                </span>
              </div>
              <div className="relative">
                <input 
                  type="text" 
                  value={singleSubject}
                  onChange={(e) => setSingleSubject(e.target.value)}
                  placeholder="Quick question about your marketing strategy"
                  className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 transition-all outline-none pr-12 font-medium"
                />
                <button 
                  onClick={() => generateAIContent('single')}
                  disabled={isGenerating}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-indigo-500 hover:bg-indigo-50 rounded-lg transition-all"
                >
                  <Sparkles className={`w-5 h-5 ${isGenerating ? 'animate-pulse' : ''}`} />
                </button>
              </div>
              {singleSubject && (
                <div className="mt-2 p-2 bg-slate-50 rounded-lg border border-slate-100 flex items-center gap-2">
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Inbox Preview:</span>
                  <span className="text-xs text-slate-600 font-medium truncate italic">
                    {singleSubject} — Hi {singleName || 'there'}, I wanted to follow up...
                  </span>
                </div>
              )}
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase">Email Body</label>
              <div className="border border-slate-200 rounded-2xl overflow-hidden focus-within:ring-2 focus-within:ring-indigo-500 transition-all">
                {/* Editor Toolbar */}
                <div className="bg-slate-50 p-2 border-b border-slate-200 flex items-center gap-1">
                  <button className="p-1.5 hover:bg-white rounded transition-colors text-slate-600"><Bold className="w-4 h-4" /></button>
                  <button className="p-1.5 hover:bg-white rounded transition-colors text-slate-600"><Italic className="w-4 h-4" /></button>
                  <button className="p-1.5 hover:bg-white rounded transition-colors text-slate-600 border-r border-slate-200 pr-2 mr-1"><List className="w-4 h-4" /></button>
                  <button className="p-1.5 hover:bg-white rounded transition-colors text-slate-600"><Link className="w-4 h-4" /></button>
                  <div className="ml-auto flex gap-2">
                    <button className="px-2 py-0.5 text-[10px] font-bold text-indigo-600 hover:bg-indigo-50 rounded transition-colors border border-indigo-100">{"{{Name}}"}</button>
                    <button className="px-2 py-0.5 text-[10px] font-bold text-indigo-600 hover:bg-indigo-50 rounded transition-colors border border-indigo-100">{"{{Email}}"}</button>
                  </div>
                </div>
                <textarea 
                  rows={8}
                  value={singleBody}
                  onChange={(e) => setSingleBody(e.target.value)}
                  placeholder="Type your message here..."
                  className="w-full px-6 py-4 bg-white outline-none resize-none leading-relaxed text-slate-700"
                />
              </div>
            </div>
          </div>

          {/* Attachments & Action Area */}
          <div className="p-8 bg-slate-50/50 flex flex-col justify-between">
            <div className="space-y-6">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest">Attachments</h4>
                  <button 
                    onClick={() => attachmentInputRef.current?.click()}
                    className="text-[10px] font-bold text-indigo-600 flex items-center gap-1 hover:underline"
                  >
                    <Paperclip className="w-3 h-3" /> Add PDF
                  </button>
                  <input type="file" ref={attachmentInputRef} className="hidden" accept=".pdf" onChange={handleFileUpload} />
                </div>
                <div className="space-y-2">
                  {attachments.length === 0 ? (
                    <div className="p-4 rounded-xl border border-dashed border-slate-200 text-center text-xs text-slate-400 italic">
                      No files attached
                    </div>
                  ) : (
                    attachments.map((file, i) => (
                      <div key={i} className="bg-white p-3 rounded-xl border border-slate-200 flex items-center justify-between shadow-sm animate-in slide-in-from-right-4">
                        <div className="flex items-center gap-2 overflow-hidden">
                          <FileText className="w-4 h-4 text-indigo-500 shrink-0" />
                          <div className="min-w-0">
                            <p className="text-xs font-bold text-slate-700 truncate">{file.name}</p>
                            <p className="text-[10px] text-slate-400">{file.size}</p>
                          </div>
                        </div>
                        <button onClick={() => setAttachments(attachments.filter((_, idx) => idx !== i))} className="text-slate-300 hover:text-rose-500">
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>

              <div className="p-4 bg-indigo-50 rounded-2xl border border-indigo-100 space-y-2">
                <h5 className="text-[10px] font-bold text-indigo-700 uppercase tracking-widest flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" /> Quick Tip
                </h5>
                <p className="text-[11px] text-indigo-800 leading-relaxed">
                  Mentioning a specific detail about their recent project increases reply rates by <span className="font-bold">40%</span>.
                </p>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-100 mt-6">
              <button 
                onClick={() => handleSend('single')}
                disabled={!singleTo || !singleSubject || isSending}
                className="w-full flex items-center justify-center gap-2 py-4 bg-indigo-600 text-white rounded-2xl font-bold shadow-xl shadow-indigo-100 hover:bg-indigo-700 disabled:bg-slate-300 transition-all active:scale-95 group"
              >
                {isSending ? <RefreshCw className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-transform" />}
                Send Individual Email
              </button>
            </div>
          </div>
        </div>
      </section>

      <div className="border-t border-slate-200" />

      {/* 2. CAMPAIGN EMAIL SEND SECTION (Existing) */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center">
              <Target className="w-4 h-4 text-white" />
            </div>
            <h2 className="text-xl font-bold text-slate-800">Campaign Outreach</h2>
          </div>
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest bg-slate-100 px-2 py-1 rounded">Mass Sending</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden flex flex-col h-[650px]">
              <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-indigo-100 rounded-xl flex items-center justify-center">
                    <SendHorizontal className="w-5 h-5 text-indigo-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-800">Campaign Composer</h3>
                    <p className="text-xs text-slate-500">Scheduled sequence for lead list</p>
                  </div>
                </div>
              </div>

              <div className="p-8 space-y-6 flex-1 overflow-y-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-500 uppercase">Target Campaign</label>
                    <select 
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none"
                      value={selectedCampaignId}
                      onChange={(e) => setSelectedCampaignId(e.target.value)}
                    >
                      {campaigns.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-500 uppercase">Total Recipients</label>
                    <div className="px-4 py-3 bg-slate-100 border border-slate-200 rounded-xl flex items-center gap-2 text-slate-600 font-medium">
                      <Users className="w-4 h-4" /> {activeCampaign?.leads.length || 0} Contacts
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase">Subject</label>
                  <div className="relative">
                    <input 
                      type="text" 
                      value={campaignSubject}
                      onChange={(e) => setCampaignSubject(e.target.value)}
                      placeholder="Enter subject..."
                      className="w-full px-4 py-3.5 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 transition-all outline-none pr-12 font-medium"
                    />
                    <button 
                      onClick={() => generateAIContent('campaign')}
                      disabled={isGenerating}
                      className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-indigo-500 hover:bg-indigo-50 rounded-lg"
                    >
                      <Sparkles className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                <div className="space-y-2 flex-1 flex flex-col">
                  <label className="text-xs font-bold text-slate-500 uppercase">Body Content</label>
                  <textarea 
                    value={campaignContent}
                    onChange={(e) => setCampaignContent(e.target.value)}
                    className="w-full flex-1 min-h-[250px] px-6 py-5 bg-white border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 transition-all outline-none resize-none leading-relaxed text-slate-700"
                  />
                </div>
              </div>

              <div className="p-6 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
                <button className="px-5 py-2.5 text-sm font-bold text-slate-600 hover:bg-slate-200 rounded-xl transition-all">Save as Template</button>
                <button 
                  onClick={() => handleSend('campaign')}
                  disabled={!campaignSubject || !campaignContent || isSending}
                  className="px-10 py-3 bg-indigo-600 text-white rounded-xl font-bold shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all"
                >
                  Launch Campaign
                </button>
              </div>
            </div>

            {status && (
              <div className={`p-5 rounded-2xl flex items-center gap-4 animate-in slide-in-from-top-4 ${status.type === 'success' ? 'bg-emerald-50 text-emerald-800 border border-emerald-100' : 'bg-rose-50 text-rose-800 border border-rose-100'}`}>
                <CheckCircle2 className="w-5 h-5" />
                <span className="font-semibold flex-1">{status.message}</span>
                <button onClick={() => setStatus(null)}><X className="w-5 h-5" /></button>
              </div>
            )}
          </div>

          <div className="space-y-6">
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
              <h4 className="font-bold text-slate-800 flex items-center gap-2">
                <Users className="w-5 h-5 text-indigo-500" />
                Live Leads Preview
              </h4>
              <div className="space-y-4">
                {activeCampaign?.leads.slice(0, 5).map((lead, i) => (
                  <div key={lead.id} className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-indigo-50 rounded-lg flex items-center justify-center text-[10px] font-bold text-indigo-600 border border-indigo-100">
                      {lead.name[0]}
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-slate-700 truncate">{lead.name}</p>
                      <p className="text-[10px] text-slate-400 truncate">{lead.email}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default EmailSend;
