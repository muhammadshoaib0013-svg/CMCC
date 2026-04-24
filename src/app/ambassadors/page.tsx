"use client";

import { motion } from "framer-motion";
import { Copy, ExternalLink, ShieldCheck, Search, Filter } from "lucide-react";

// Generate mock data for 25 ambassadors
const universities = ["Stanford", "MIT", "Harvard", "UC Berkeley", "UCLA", "NYU", "UT Austin", "Michigan", "USC", "Cornell"];
const statuses = ["High Performer", "On Track", "Needs Attention"];

const mockAmbassadors = Array.from({ length: 25 }, (_, i) => ({
  id: `AMB-${1000 + i}`,
  name: `Ambassador ${i + 1}`,
  university: universities[i % universities.length],
  link: `asklumen.ai/ref/amb${i + 1}`,
  signups: Math.floor(Math.random() * 500) + 10,
  status: statuses[i % 3]
})).sort((a, b) => b.signups - a.signups);

export default function AmbassadorTracker() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-text-light">Ground-Force Tracker</h1>
          <p className="text-text-main mt-1">Campus Ambassador Performance & Analytics</p>
        </div>
        <div className="flex gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-text-main absolute left-3 top-1/2 -translate-y-1/2" />
            <input 
              type="text" 
              placeholder="Search ambassadors..." 
              className="bg-charcoal-deep border border-charcoal-light rounded-lg pl-9 pr-4 py-2 text-sm text-text-light focus:outline-none focus:border-gold/50 w-64"
            />
          </div>
          <button className="bg-charcoal-mid border border-charcoal-light hover:bg-charcoal-light text-text-light px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 transition-colors">
            <Filter className="w-4 h-4" />
            Filter
          </button>
        </div>
      </div>

      {/* Top Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-charcoal-mid/40 border border-charcoal-light rounded-xl p-4">
          <p className="text-xs text-text-main uppercase tracking-wider font-bold">Total Ambassadors</p>
          <p className="text-2xl font-bold text-text-light mt-1">25</p>
        </div>
        <div className="bg-charcoal-mid/40 border border-charcoal-light rounded-xl p-4">
          <p className="text-xs text-text-main uppercase tracking-wider font-bold">Total Signups Driven</p>
          <p className="text-2xl font-bold text-gold mt-1">
            {mockAmbassadors.reduce((acc, curr) => acc + curr.signups, 0).toLocaleString()}
          </p>
        </div>
        <div className="bg-charcoal-mid/40 border border-charcoal-light rounded-xl p-4">
          <p className="text-xs text-text-main uppercase tracking-wider font-bold">Top Campus</p>
          <p className="text-2xl font-bold text-text-light mt-1">{universities[0]}</p>
        </div>
        <div className="bg-charcoal-mid/40 border border-charcoal-light rounded-xl p-4 border-l-4 border-l-success">
          <p className="text-xs text-text-main uppercase tracking-wider font-bold">High Performers</p>
          <p className="text-2xl font-bold text-success mt-1">
            {mockAmbassadors.filter(a => a.status === "High Performer").length}
          </p>
        </div>
      </div>

      {/* Table */}
      <div className="bg-charcoal-mid/40 border border-charcoal-light rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-charcoal-light bg-charcoal-deep/50">
                <th className="py-4 px-6 text-xs font-bold text-text-main uppercase tracking-wider">Name / ID</th>
                <th className="py-4 px-6 text-xs font-bold text-text-main uppercase tracking-wider">University</th>
                <th className="py-4 px-6 text-xs font-bold text-text-main uppercase tracking-wider">Assigned Link</th>
                <th className="py-4 px-6 text-xs font-bold text-text-main uppercase tracking-wider">Signups Driven</th>
                <th className="py-4 px-6 text-xs font-bold text-text-main uppercase tracking-wider">Conversion Status</th>
                <th className="py-4 px-6 text-xs font-bold text-text-main uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-charcoal-light">
              {mockAmbassadors.map((ambassador, idx) => (
                <motion.tr 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.02 }}
                  key={ambassador.id} 
                  className="hover:bg-charcoal-mid/60 transition-colors"
                >
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-charcoal-light to-charcoal-mid flex items-center justify-center font-bold text-text-light text-xs">
                        {ambassador.name.split(' ')[0][0]}{ambassador.name.split(' ')[1][0]}
                      </div>
                      <div>
                        <p className="font-bold text-text-light text-sm">{ambassador.name}</p>
                        <p className="text-xs text-text-main">{ambassador.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <span className="text-sm text-text-light">{ambassador.university}</span>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-2 group cursor-pointer">
                      <span className="text-sm font-mono text-gold group-hover:underline">{ambassador.link}</span>
                      <Copy className="w-3 h-3 text-text-main opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-text-light">{ambassador.signups.toLocaleString()}</span>
                      {idx < 3 && <ShieldCheck className="w-4 h-4 text-gold" />}
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border
                      ${ambassador.status === 'High Performer' ? 'bg-success/10 text-success border-success/20' : 
                        ambassador.status === 'On Track' ? 'bg-blue-500/10 text-blue-400 border-blue-500/20' : 
                        'bg-danger/10 text-danger border-danger/20'}`}
                    >
                      {ambassador.status}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <button className="text-text-main hover:text-gold transition-colors p-2 rounded hover:bg-charcoal-light">
                      <ExternalLink className="w-4 h-4" />
                    </button>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
