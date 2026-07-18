import React, { useState } from 'react';

const initialLogs = [];

export default function HistoryPage() {
  const [logs, setLogs] = useState(initialLogs);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [timeFilter, setTimeFilter] = useState('Last 30 Days');

  // Filter logs based on search and status filter
  const filteredLogs = logs.filter((log) => {
    const matchesSearch = log.fileName.toLowerCase().includes(searchTerm.toLowerCase()) || log.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All' || log.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Success':
        return (
          <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-bold bg-[#E8F5E9] text-[#2E7D32] border border-[#C8E6C9] uppercase">
            Success
          </span>
        );
      case 'Partial':
        return (
          <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-bold bg-[#FFF8E1] text-[#F57F17] border border-[#FFECB3] uppercase">
            Partial
          </span>
        );
      case 'Failed':
        return (
          <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-bold bg-[#FFEBEE] text-[#C62828] border border-[#FFCDD2] uppercase">
            Failed
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Header & Search Filters */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h3 className="font-display text-headline-lg font-bold text-primary">Import History</h3>
          <p className="text-on-surface-variant text-xs mt-1">
            Track and manage your data ingestion pipelines and error reports.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          {/* Search bar */}
          <div className="relative min-w-[240px]">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-[18px]">
              search
            </span>
            <input
              type="text"
              placeholder="Search by file name or ID..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 border border-outline-variant rounded-lg font-body-sm text-body-sm bg-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
            />
          </div>

          {/* Status Filter */}
          <div className="relative min-w-[120px]">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full bg-white border border-outline-variant rounded-lg px-4 py-2 text-body-sm font-semibold text-secondary focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary cursor-pointer appearance-none"
            >
              <option value="All">All Status</option>
              <option value="Success">Success</option>
              <option value="Partial">Partial</option>
              <option value="Failed">Failed</option>
            </select>
            <span className="material-symbols-outlined absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-outline">
              expand_more
            </span>
          </div>

          {/* Time Filter */}
          <div className="relative min-w-[140px]">
            <select
              value={timeFilter}
              onChange={(e) => setTimeFilter(e.target.value)}
              className="w-full bg-white border border-outline-variant rounded-lg px-4 py-2 text-body-sm font-semibold text-secondary focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary cursor-pointer appearance-none"
            >
              <option value="Last 30 Days">Last 30 Days</option>
              <option value="Last 7 Days">Last 7 Days</option>
              <option value="Today">Today</option>
            </select>
            <span className="material-symbols-outlined absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-outline">
              calendar_today
            </span>
          </div>
        </div>
      </div>

      {/* Stats Overview - Bento Layout */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 shadow-sm">
          <p className="text-label-md text-outline uppercase tracking-wider mb-1 text-xs">Total Imports</p>
          <p className="text-display font-bold text-on-surface">1,284</p>
          <p className="text-[10px] text-primary font-semibold mt-2 flex items-center gap-1">
            <span className="material-symbols-outlined text-[12px]">trending_up</span> +12% this month
          </p>
        </div>
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 shadow-sm">
          <p className="text-label-md text-outline uppercase tracking-wider mb-1 text-xs">Success Rate</p>
          <p className="text-display font-bold text-on-surface">94.2%</p>
          <div className="w-full bg-outline-variant h-1 rounded-full mt-3">
            <div className="bg-primary h-full w-[94%]" />
          </div>
        </div>
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 md:col-span-2 relative overflow-hidden shadow-sm">
          <div className="relative z-10">
            <p className="text-label-md text-outline uppercase tracking-wider mb-1 text-xs">Data Volume Processed</p>
            <p className="text-display font-bold text-on-surface">4.8 TB</p>
            <p className="text-body-sm text-on-surface-variant mt-2">Aggregated across all workspaces</p>
          </div>
          <div className="absolute -right-4 -bottom-4 opacity-10">
            <span className="material-symbols-outlined text-[120px] text-primary">database</span>
          </div>
        </div>
      </div>

      {/* Main Data Table Container */}
      <div className="bg-surface-container-lowest border border-outline-variant rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-surface-container border-b border-outline-variant">
                <th className="text-left py-3 px-6 font-label-md text-secondary uppercase tracking-widest font-bold text-xs">
                  File Name
                </th>
                <th className="text-left py-3 px-6 font-label-md text-secondary uppercase tracking-widest font-bold text-xs">
                  Upload Date
                </th>
                <th className="text-right py-3 px-6 font-label-md text-secondary uppercase tracking-widest font-bold text-xs">
                  Total Rows
                </th>
                <th className="text-right py-3 px-6 font-label-md text-secondary uppercase tracking-widest font-bold text-xs">
                  Success
                </th>
                <th className="text-right py-3 px-6 font-label-md text-secondary uppercase tracking-widest font-bold text-xs">
                  Failures
                </th>
                <th className="text-left py-3 px-6 font-label-md text-secondary uppercase tracking-widest font-bold text-xs">
                  Status
                </th>
                <th className="py-3 px-6"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant">
              {filteredLogs.length > 0 ? (
                filteredLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-surface transition-colors">
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <span className="material-symbols-outlined text-primary text-[20px]">
                          description
                        </span>
                        <div>
                          <p className="font-semibold text-on-surface text-body-md">{log.fileName}</p>
                          <p className="text-xs text-outline font-mono-data">ID: {log.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-body-sm text-on-surface-variant">{log.date}</td>
                    <td className="py-4 px-6 text-right font-mono-data text-body-sm">
                      {log.totalRows.toLocaleString()}
                    </td>
                    <td className="py-4 px-6 text-right font-mono-data text-body-sm text-primary font-semibold">
                      {log.success.toLocaleString()}
                    </td>
                    <td 
                      className={`py-4 px-6 text-right font-mono-data text-body-sm ${
                        log.failures > 0 ? 'text-error font-semibold' : 'text-outline'
                      }`}
                    >
                      {log.failures.toLocaleString()}
                    </td>
                    <td className="py-4 px-6">{getStatusBadge(log.status)}</td>
                    <td className="py-4 px-6 text-right">
                      <button className="p-1 hover:bg-surface-container-high rounded transition-colors text-outline cursor-pointer">
                        <span className="material-symbols-outlined">more_vert</span>
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="py-12 text-center text-on-surface-variant font-medium text-sm">
                    No matching import logs found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Footer */}
        <div className="bg-surface-container-low px-6 py-3 border-t border-outline-variant flex items-center justify-between">
          <p className="text-body-sm text-on-surface-variant">
            Showing <span className="font-semibold">1 to {filteredLogs.length}</span> of{' '}
            <span className="font-semibold">{filteredLogs.length}</span> entries
          </p>
          <div className="flex items-center gap-1">
            <button className="p-2 text-outline hover:bg-surface-container-high rounded disabled:opacity-30" disabled>
              <span className="material-symbols-outlined">chevron_left</span>
            </button>
            <button className="w-8 h-8 flex items-center justify-center bg-primary text-white font-bold rounded-md text-xs">
              1
            </button>
            <button className="p-2 text-outline hover:bg-surface-container-high rounded" disabled>
              <span className="material-symbols-outlined">chevron_right</span>
            </button>
          </div>
        </div>
      </div>

      {/* Contextual Help / System Status */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-4 bg-white border border-outline-variant rounded-xl flex items-start gap-4 shadow-sm">
          <div className="p-2 bg-primary/10 rounded-lg text-primary">
            <span className="material-symbols-outlined">info</span>
          </div>
          <div>
            <h4 className="text-body-md font-bold text-on-surface mb-1">Partial Imports</h4>
            <p className="text-body-sm text-on-surface-variant leading-relaxed">
              Files marked as "Partial" contain valid rows that were successfully imported 
              while skipped rows were logged due to validation errors. Check the error logs to 
              rectify and re-upload failed entries.
            </p>
          </div>
        </div>
        <div className="p-4 bg-white border border-outline-variant rounded-xl flex items-start gap-4 shadow-sm">
          <div className="p-2 bg-secondary/10 rounded-lg text-secondary">
            <span className="material-symbols-outlined">bolt</span>
          </div>
          <div>
            <h4 className="text-body-md font-bold text-on-surface mb-1">Auto-cleanup Policy</h4>
            <p className="text-body-sm text-on-surface-variant leading-relaxed">
              Detailed row-level logs are retained for 90 days. Summary data is kept indefinitely 
              for your workspace reporting and audit trails.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
