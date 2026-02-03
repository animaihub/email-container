import React, { useState, useRef } from 'react';
import { Campaign, CampaignStatus, CampaignState, Lead } from '../types';
import {
  Plus,
  Search,
  Filter,
  Trash2,
  Pause,
  Play,
  Edit2,
  Eye,
  Upload,
  FileText,
  Check,
  ChevronRight,
  ArrowLeft,
  X,
  Lock,
  Calendar,
  Zap
} from 'lucide-react';
import { getStatusColor, getStateColor } from '../constants';

interface CampaignsProps {
  campaigns: Campaign[];
  setCampaigns: React.Dispatch<React.SetStateAction<Campaign[]>>;
}

const Campaigns: React.FC<CampaignsProps> = ({ campaigns, setCampaigns }) => {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingCampaignId, setEditingCampaignId] = useState<string | null>(null);
  const [step, setStep] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');

  const [formData, setFormData] = useState({
    name: '',
    goal: 'Cold Outreach' as 'Cold Outreach' | 'Follow-up',
    leads: [] as Lead[],
    subject: '',
    body: '',
    emailsPerDay: 50,
    startTime: '09:00'
  });

  const fileInputRef = useRef<HTMLInputElement>(null);

  /* ---------------- HANDLERS ---------------- */

  const closeForm = () => {
    setIsFormOpen(false);
    setEditingCampaignId(null);
    setStep(1);
    setFormData({
      name: '',
      goal: 'Cold Outreach',
      leads: [],
      subject: '',
      body: '',
      emailsPerDay: 50,
      startTime: '09:00'
    });
  };

  const handleSave = () => {
    if (editingCampaignId) {
      setCampaigns(prev =>
        prev.map(c =>
          c.id === editingCampaignId
            ? { ...c, ...formData }
            : c
        )
      );
    } else {
      const newCampaign: Campaign = {
        id: Date.now().toString(),
        name: formData.name,
        goal: formData.goal,
        leads: formData.leads,
        sent: 0,
        opened: 0,
        replies: 0,
        conversions: 0,
        status: CampaignStatus.COOL,
        state: CampaignState.DRAFT,
        createdAt: new Date().toISOString().split('T')[0],
        subject: formData.subject,
        body: formData.body,
        emailsPerDay: formData.emailsPerDay,
        startTime: formData.startTime
      };

      setCampaigns(prev => [newCampaign, ...prev]);
    }

    closeForm();
  };

  const toggleCampaignState = (id: string) => {
    setCampaigns(prev =>
      prev.map(c =>
        c.id === id
          ? {
              ...c,
              state:
                c.state === CampaignState.RUNNING
                  ? CampaignState.PAUSED
                  : CampaignState.RUNNING
            }
          : c
      )
    );
  };

  const handleFileUpload = () => {
    const demoLeads: Lead[] = [
      { id: Math.random().toString(), name: 'John Doe', email: 'john@example.com' },
      { id: Math.random().toString(), name: 'Jane Smith', email: 'jane@example.com' }
    ];

    const unique = demoLeads.filter(
      nl => !formData.leads.find(l => l.email === nl.email)
    );

    setFormData(prev => ({ ...prev, leads: [...prev.leads, ...unique] }));
  };

  const removeLead = (id: string) => {
    setFormData(prev => ({
      ...prev,
      leads: prev.leads.filter(l => l.id !== id)
    }));
  };

  const filteredCampaigns = campaigns.filter(c =>
    c.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  /* ---------------- FORM VIEW ---------------- */

  if (isFormOpen) {
    return (
      <div className="max-w-4xl mx-auto bg-white rounded-3xl border shadow-xl">
        <div className="p-6 border-b flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => (step > 1 ? setStep(step - 1) : closeForm())}
            >
              <ArrowLeft />
            </button>
            <h2 className="text-xl font-bold">
              {editingCampaignId ? 'Edit Campaign' : 'Create Campaign'}
            </h2>
          </div>
          <button onClick={closeForm}>
            <X />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {step === 1 && (
            <>
              <input
                className="w-full border p-3 rounded-xl"
                placeholder="Campaign Name"
                value={formData.name}
                onChange={e =>
                  setFormData({ ...formData, name: e.target.value })
                }
              />

              <input
                type="range"
                min={10}
                max={500}
                step={10}
                value={formData.emailsPerDay}
                onChange={e =>
                  setFormData({
                    ...formData,
                    emailsPerDay: Number(e.target.value)
                  })
                }
              />
            </>
          )}

          {step === 2 && (
            <>
              <button
                onClick={handleFileUpload}
                className="border-dashed border p-6 rounded-xl w-full"
              >
                <Upload /> Upload Leads
              </button>

              {formData.leads.map(l => (
                <div
                  key={l.id}
                  className="flex justify-between border p-2 rounded"
                >
                  <span>{l.email}</span>
                  <button onClick={() => removeLead(l.id)}>
                    <Trash2 />
                  </button>
                </div>
              ))}
            </>
          )}

          {step === 3 && (
            <>
              <input
                className="w-full border p-3 rounded-xl"
                placeholder="Email Subject"
                value={formData.subject}
                onChange={e =>
                  setFormData({ ...formData, subject: e.target.value })
                }
              />
              <textarea
                className="w-full border p-3 rounded-xl"
                rows={5}
                placeholder="Email Body"
                value={formData.body}
                onChange={e =>
                  setFormData({ ...formData, body: e.target.value })
                }
              />
              <input
                type="time"
                value={formData.startTime}
                onChange={e =>
                  setFormData({ ...formData, startTime: e.target.value })
                }
              />
            </>
          )}
        </div>

        <div className="p-6 border-t flex justify-between">
          <button onClick={closeForm}>Cancel</button>
          <button
            onClick={() => (step < 3 ? setStep(step + 1) : handleSave())}
            className="bg-indigo-600 text-white px-6 py-2 rounded-xl"
          >
            {step < 3 ? 'Continue' : 'Save Campaign'}
          </button>
        </div>
      </div>
    );
  }

  /* ---------------- LIST VIEW ---------------- */

  return (
    <div className="space-y-6">
      <div className="flex justify-between">
        <input
          className="border p-2 rounded-xl"
          placeholder="Search..."
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
        />
        <button
          onClick={() => setIsFormOpen(true)}
          className="bg-indigo-600 text-white px-4 py-2 rounded-xl"
        >
          <Plus /> Create
        </button>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {filteredCampaigns.map(campaign => (
          <div
            key={campaign.id}
            className="border rounded-2xl p-4 space-y-4"
          >
            <div className="flex justify-between">
              <h3 className="font-bold">{campaign.name}</h3>
              <span className={getStatusColor(campaign.status)}>
                {campaign.status}
              </span>
            </div>

            <div className="flex justify-between text-sm">
              <span>Leads: {campaign.leads.length}</span>
              <span>{campaign.emailsPerDay}/day</span>
            </div>

            <div className="flex justify-between items-center">
              <span className={getStateColor(campaign.state)}>
                {campaign.state}
              </span>

              <div className="flex gap-2">
                <button>
                  <Eye />
                </button>
                <button onClick={() => toggleCampaignState(campaign.id)}>
                  {campaign.state === CampaignState.RUNNING ? (
                    <Pause />
                  ) : (
                    <Play />
                  )}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Campaigns;
