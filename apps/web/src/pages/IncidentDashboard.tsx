import React from 'react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Cell
} from 'recharts';
import { 
  ShieldAlert, 
  Activity, 
  Network, 
  Database, 
  Zap,
  CheckCircle2,
  AlertTriangle,
  ArrowUpRight,
  Clock,
  ExternalLink
} from 'lucide-react';

const alertData = [
  { name: '00:00', alerts: 12 },
  { name: '04:00', alerts: 8 },
  { name: '08:00', alerts: 15 },
  { name: '12:00', alerts: 45 },
  { name: '16:00', alerts: 110 },
  { name: '20:00', alerts: 85 },
  { name: '23:59', alerts: 40 },
];

const KPI_CARDS = [
  { title: 'Active Incidents', value: '4', trend: 'Critical', color: 'red', icon: ShieldAlert },
  { title: 'Isolated Assets', value: '182', trend: '+12 last hour', color: 'red', icon: Network },
  { title: 'Mean Time to Contain', value: '42m', trend: '-15% YoY', color: 'red', icon: Clock },
  { title: 'Recovery Success', value: '99.8%', trend: 'Target: 100%', color: 'red', icon: CheckCircle2 },
];

const IncidentDashboard = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Ransomware Response Intelligence</h1>
          <p className="text-slate-400">Strategic oversight of active incidents, automated containment, and recovery orchestration.</p>
        </div>
        <div className="flex gap-2">
          <button className="bg-slate-800 hover:bg-slate-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all">
            Export IR Report
          </button>
          <button className="bg-red-600 hover:bg-red-500 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all">
            New Manual Incident
          </button>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {KPI_CARDS.map((card) => (
          <div key={card.title} className="bg-slate-900 border border-slate-800 p-6 rounded-2xl relative group hover:border-slate-700 transition-all">
            <div className="flex justify-between items-start">
              <div className={`p-2 bg-${card.color}-600/10 rounded-lg`}>
                <card.icon className={`w-6 h-6 text-${card.color}-400`} />
              </div>
              <div className={`text-xs font-medium ${card.trend.includes('+') ? 'text-red-400' : 'text-slate-400'}`}>
                {card.trend}
              </div>
            </div>
            <div className="mt-4">
              <p className="text-sm text-slate-500 font-medium">{card.title}</p>
              <p className="text-3xl font-bold text-white mt-1">{card.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Alerts Graph */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 p-6 rounded-2xl">
          <h3 className="text-lg font-bold text-white mb-6">Encryption Spike Anomaly Detection</h3>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={alertData}>
                <defs>
                  <linearGradient id="colorAlerts" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px' }}
                />
                <Area type="monotone" dataKey="alerts" stroke="#ef4444" fill="url(#colorAlerts)" name="Detection Signals" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Affected Systems Distribution */}
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl flex flex-col">
          <h3 className="text-lg font-bold text-white mb-6">Affected Infrastructure Distribution</h3>
          <div className="flex-1 space-y-6">
            {[
              { name: 'Core Database Servers', count: 4, color: 'bg-red-600' },
              { name: 'VDI Workstations', count: 145, color: 'bg-red-500' },
              { name: 'Branch Office Gateways', count: 12, color: 'bg-red-400' },
              { name: 'Public Cloud Instances', count: 21, color: 'bg-slate-500' },
            ].map((sys) => (
              <div key={sys.name} className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-300 font-medium">{sys.name}</span>
                  <span className="text-slate-400 font-bold">{sys.count}</span>
                </div>
                <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                  <div className={`h-full ${sys.color}`} style={{ width: `${(sys.count/182)*100}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Active Incident List */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
        <div className="p-6 border-b border-slate-800 flex items-center justify-between">
          <h3 className="text-lg font-bold text-white">Critical Incident Queue</h3>
          <button className="text-red-400 hover:text-red-300 text-sm font-medium">View All Incidents</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-800/50 text-slate-400 text-xs uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4 font-semibold">Incident ID</th>
                <th className="px-6 py-4 font-semibold">Phase</th>
                <th className="px-6 py-4 font-semibold">Severity</th>
                <th className="px-6 py-4 font-semibold">Affected Assets</th>
                <th className="px-6 py-4 font-semibold">MTTC</th>
                <th className="px-6 py-4 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {[
                { id: 'INC-2026-9921', phase: 'CONTAINMENT', severity: 'CRITICAL', assets: '12', mttc: '14m 20s' },
                { id: 'INC-2026-9918', phase: 'ERADICATION', severity: 'CRITICAL', assets: '4', mttc: '42m 10s' },
                { id: 'INC-2026-9884', phase: 'IDENTIFICATION', severity: 'HIGH', assets: '1', mttc: '5m 02s' },
              ].map((row, i) => (
                <tr key={i} className="hover:bg-slate-800/50 transition-all group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <ShieldAlert className="w-4 h-4 text-red-400" />
                      <span className="text-sm font-medium text-slate-300">{row.id}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-[10px] font-bold uppercase bg-red-500/10 text-red-400 px-2 py-1 rounded border border-red-500/20">{row.phase}</span>
                  </td>
                  <td className="px-6 py-4 text-sm text-red-400 font-bold">{row.severity}</td>
                  <td className="px-6 py-4 text-sm text-slate-400">{row.assets} Assets</td>
                  <td className="px-6 py-4 text-xs text-slate-500 font-mono">{row.mttc}</td>
                  <td className="px-6 py-4">
                    <button className="text-red-400 hover:text-red-300 text-xs font-bold uppercase tracking-wider flex items-center gap-1">
                      RESPOND <ExternalLink size={12} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default IncidentDashboard;
