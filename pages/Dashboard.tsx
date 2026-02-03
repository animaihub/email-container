
import React from 'react';
import { Campaign, CampaignStatus, CampaignState } from '../types';
import { 
  Users, 
  Mail, 
  Send, 
  CheckCircle, 
  MessageSquare, 
  TrendingUp,
  Flame,
  Snowflake,
  Thermometer,
  MoreVertical
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart, 
  Area 
} from 'recharts';
import { getStatusColor, getStateColor } from '../constants';

interface DashboardProps {
  campaigns: Campaign[];
}

const mockChartData = [
  { name: 'Mon', sends: 450, opens: 320, replies: 45 },
  { name: 'Tue', sends: 600, opens: 400, replies: 52 },
  { name: 'Wed', sends: 550, opens: 380, replies: 48 },
  { name: 'Thu', sends: 800, opens: 600, replies: 85 },
  { name: 'Fri', sends: 700, opens: 520, replies: 65 },
  { name: 'Sat', sends: 300, opens: 180, replies: 20 },
  { name: 'Sun', sends: 400, opens: 250, replies: 35 },
];

const Dashboard: React.FC<DashboardProps> = ({ campaigns }) => {
  const totals = campaigns.reduce((acc, c) => ({
    campaigns: acc.campaigns + 1,
    leads: acc.leads + c.leads.length,
    sent: acc.sent + c.sent,
    opened: acc.opened + c.opened,
    replies: acc.replies + c.replies,
    conversions: acc.conversions + c.conversions
  }), { campaigns: 0, leads: 0, sent: 0, opened: 0, replies: 0, conversions: 0 });

  const stats = [
    { label: 'Total Campaigns', value: totals.campaigns, icon: <Mail className="w-5 h-5 text-indigo-600" />, color: 'bg-indigo-50' },
    { label: 'Total Leads', value: totals.leads.toLocaleString(), icon: <Users className="w-5 h-5 text-emerald-600" />, color: 'bg-emerald-50' },
    { label: 'Emails Sent', value: totals.sent.toLocaleString(), icon: <Send className="w-5 h-5 text-blue-600" />, color: 'bg-blue-50' },
    { label: 'Emails Opened', value: totals.opened.toLocaleString(), icon: <TrendingUp className="w-5 h-5 text-amber-600" />, color: 'bg-amber-50' },
    { label: 'Replies Received', value: totals.replies.toLocaleString(), icon: <MessageSquare className="w-5 h-5 text-purple-600" />, color: 'bg-purple-50' },
    { label: 'Conversions', value: totals.conversions, icon: <CheckCircle className="w-5 h-5 text-rose-600" />, color: 'bg-rose-50' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col gap-3">
            <div className={`w-10 h-10 rounded-xl ${stat.color} flex items-center justify-center`}>
              {stat.icon}
            </div>
            <div>
              <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">{stat.label}</p>
              <h4 className="text-2xl font-bold text-slate-800">{stat.value}</h4>
            </div>
          </div>
        ))}
      </div>

      {/* Main Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-lg font-bold text-slate-800">Email Engagement</h3>
              <p className="text-sm text-slate-500">Daily breakdown of sends and opens</p>
            </div>
          </div>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={mockChartData}>
                <defs>
                  <linearGradient id="colorSends" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorOpens" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)'}} 
                />
                <Area type="monotone" dataKey="sends" stroke="#4f46e5" strokeWidth={3} fillOpacity={1} fill="url(#colorSends)" />
                <Area type="monotone" dataKey="opens" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorOpens)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-lg font-bold text-slate-800">Reply Rates</h3>
              <p className="text-sm text-slate-500">Positive responses over time</p>
            </div>
          </div>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={mockChartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <Tooltip contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)'}} />
                <Line type="monotone" dataKey="replies" stroke="#8b5cf6" strokeWidth={3} dot={{r: 4, strokeWidth: 2, fill: '#fff'}} activeDot={{r: 6}} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Campaigns Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center">
          <h3 className="text-lg font-bold text-slate-800">Recent Campaigns</h3>
          <button className="text-sm font-semibold text-indigo-600 hover:text-indigo-700">View All</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/50">
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Campaign Name</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Leads</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Sent</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Open Rate</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Reply Rate</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">State</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {campaigns.map((campaign) => {
                const openRate = ((campaign.opened / campaign.sent) * 100 || 0).toFixed(1);
                const replyRate = ((campaign.replies / campaign.sent) * 100 || 0).toFixed(1);
                
                return (
                  <tr key={campaign.id} className="hover:bg-slate-50/80 transition-colors group">
                    <td className="px-6 py-4 font-medium text-slate-800">{campaign.name}</td>
                    <td className="px-6 py-4 text-slate-600">{campaign.leads.length}</td>
                    <td className="px-6 py-4 text-slate-600">{campaign.sent}</td>
                    <td className="px-6 py-4 text-slate-600">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold">{openRate}%</span>
                        <div className="w-16 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                          <div className="h-full bg-blue-500" style={{width: `${openRate}%`}} />
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-slate-600">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold">{replyRate}%</span>
                        <div className="w-16 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                          <div className="h-full bg-purple-500" style={{width: `${replyRate}%`}} />
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-bold border ${getStatusColor(campaign.status)}`}>
                        {campaign.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className={`flex items-center gap-1.5 text-sm font-medium ${getStateColor(campaign.state)}`}>
                        <span className={`w-2 h-2 rounded-full bg-current opacity-70`}></span>
                        {campaign.state}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg">
                        <MoreVertical className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
