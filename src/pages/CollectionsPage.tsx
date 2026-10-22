import { useState, useMemo } from 'react';
import { transactions, weeklyCollectionData, monthlyRevenueData } from '@/data';
import { Card, CardHeader, Avatar, Badge, StatusBadge, StatCard, SectionHeader, Button, Select } from '@/components/ui';
import { PageWrapper } from '@/components/Layout';
import { DollarSign, TrendingUp, Clock, AlertCircle, Download, Wallet, CreditCard, Banknote, Building2 } from 'lucide-react';

export function CollectionsPage() {
  const [filter, setFilter] = useState('all');
  const [period, setPeriod] = useState('week');

  const filtered = useMemo(() => {
    if (filter === 'all') return transactions;
    return transactions.filter((t) => t.status === filter);
  }, [filter]);

  const totalPaid = transactions.filter((t) => t.status === 'Paid').reduce((s, t) => s + t.amount, 0);
  const totalPending = transactions.filter((t) => t.status === 'Pending').reduce((s, t) => s + t.amount, 0);
  const totalOverdue = transactions.filter((t) => t.status === 'Overdue').reduce((s, t) => s + t.amount, 0);
  const totalRevenue = totalPaid + totalPending + totalOverdue;

  const maxWeekly = Math.max(...weeklyCollectionData.map((d) => d.amount));
  const maxMonthly = Math.max(...monthlyRevenueData.map((d) => d.amount));

  const methodIcons: Record<string, typeof Wallet> = {
    Cash: Banknote,
    Card: CreditCard,
    Insurance: Building2,
    'Bank Transfer': Wallet,
  };
  const methodColors: Record<string, string> = {
    Cash: 'bg-success-50 text-success-600',
    Card: 'bg-secondary-50 text-secondary-600',
    Insurance: 'bg-accent-50 text-accent-600',
    'Bank Transfer': 'bg-primary-50 text-primary-600',
  };

  return (
    <PageWrapper>
      <SectionHeader
        title="Collections & Revenue"
        subtitle="Consultation fees, transactions, and financial overview"
        action={<Button variant="outline"><Download className="w-4 h-4" /> Export Report</Button>}
      />

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Total Revenue" value={`$${totalRevenue.toLocaleString()}`} icon={<DollarSign className="w-5 h-5" />} trend="15%" trendUp color="primary" />
        <StatCard label="Collected" value={`$${totalPaid.toLocaleString()}`} icon={<TrendingUp className="w-5 h-5" />} trend="22%" trendUp color="success" />
        <StatCard label="Pending" value={`$${totalPending.toLocaleString()}`} icon={<Clock className="w-5 h-5" />} color="warning" />
        <StatCard label="Overdue" value={`$${totalOverdue.toLocaleString()}`} icon={<AlertCircle className="w-5 h-5" />} trend="1 invoice" trendUp={false} color="error" />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <Card>
          <CardHeader title="Weekly Collections" subtitle="Last 7 days" action={
            <Select value={period} onChange={setPeriod} options={[{ value: 'week', label: 'This Week' }, { value: 'month', label: 'This Month' }]} />
          } />
          <div className="p-5">
            <div className="flex items-end justify-between gap-3 h-44">
              {weeklyCollectionData.map((d) => (
                <div key={d.day} className="flex-1 flex flex-col items-center gap-2">
                  <div className="w-full flex items-end justify-center flex-1">
                    <div
                      className="w-full max-w-[32px] rounded-t-lg bg-gradient-to-t from-primary-500 to-primary-400 hover:from-primary-600 hover:to-primary-500 transition-all duration-300 cursor-pointer relative group"
                      style={{ height: `${(d.amount / maxWeekly) * 100}%`, minHeight: d.amount > 0 ? '4px' : '0' }}
                    >
                      <span className="absolute -top-7 left-1/2 -translate-x-1/2 text-[10px] font-semibold text-neutral-700 bg-white px-1.5 py-0.5 rounded shadow-sm opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                        ${d.amount.toLocaleString()}
                      </span>
                    </div>
                  </div>
                  <span className="text-[10px] font-medium text-neutral-400">{d.day}</span>
                </div>
              ))}
            </div>
          </div>
        </Card>

        <Card>
          <CardHeader title="Monthly Revenue Trend" subtitle="Last 6 months" />
          <div className="p-5">
            <div className="flex items-end justify-between gap-3 h-44">
              {monthlyRevenueData.map((d) => (
                <div key={d.month} className="flex-1 flex flex-col items-center gap-2">
                  <div className="w-full flex items-end justify-center flex-1">
                    <div
                      className="w-full max-w-[32px] rounded-t-lg bg-gradient-to-t from-secondary-500 to-secondary-400 hover:from-secondary-600 hover:to-secondary-500 transition-all duration-300 cursor-pointer relative group"
                      style={{ height: `${(d.amount / maxMonthly) * 100}%` }}
                    >
                      <span className="absolute -top-8 left-1/2 -translate-x-1/2 text-[10px] font-semibold text-neutral-700 bg-white px-1.5 py-0.5 rounded shadow-sm opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                        ${(d.amount / 1000).toFixed(1)}k
                      </span>
                    </div>
                  </div>
                  <span className="text-[10px] font-medium text-neutral-400">{d.month}</span>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>

      {/* Transactions table */}
      <Card>
        <CardHeader
          title="Transactions"
          subtitle={`${filtered.length} transactions`}
          action={
            <Select value={filter} onChange={setFilter} options={[
              { value: 'all', label: 'All Status' },
              { value: 'Paid', label: 'Paid' },
              { value: 'Pending', label: 'Pending' },
              { value: 'Overdue', label: 'Overdue' },
            ]} />
          }
        />
        <div className="overflow-x-auto scrollbar-thin">
          <table className="w-full">
            <thead>
              <tr className="border-b border-neutral-100">
                <th className="text-left text-xs font-medium text-neutral-400 px-6 py-3">Patient</th>
                <th className="text-left text-xs font-medium text-neutral-400 py-3 hidden md:table-cell">Description</th>
                <th className="text-left text-xs font-medium text-neutral-400 py-3 hidden sm:table-cell">Method</th>
                <th className="text-left text-xs font-medium text-neutral-400 py-3 hidden lg:table-cell">Date</th>
                <th className="text-right text-xs font-medium text-neutral-400 py-3">Amount</th>
                <th className="text-right text-xs font-medium text-neutral-400 px-6 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-50">
              {filtered.map((t) => {
                const MethodIcon = methodIcons[t.method] || Wallet;
                return (
                  <tr key={t.id} className="hover:bg-neutral-50/50 transition-colors">
                    <td className="px-6 py-3.5">
                      <div className="flex items-center gap-3">
                        <Avatar src={t.patientAvatar} alt={t.patientName} size="sm" />
                        <span className="text-sm font-medium text-neutral-800">{t.patientName}</span>
                      </div>
                    </td>
                    <td className="py-3.5 hidden md:table-cell">
                      <span className="text-sm text-neutral-600">{t.description}</span>
                    </td>
                    <td className="py-3.5 hidden sm:table-cell">
                      <div className="flex items-center gap-2">
                        <div className={`w-7 h-7 rounded-lg flex items-center justify-center ${methodColors[t.method] || ''}`}>
                          <MethodIcon className="w-3.5 h-3.5" />
                        </div>
                        <span className="text-sm text-neutral-600">{t.method}</span>
                      </div>
                    </td>
                    <td className="py-3.5 hidden lg:table-cell">
                      <span className="text-sm text-neutral-500">{t.date}</span>
                    </td>
                    <td className="py-3.5 text-right">
                      <span className="text-sm font-bold text-neutral-900">${t.amount.toLocaleString()}</span>
                    </td>
                    <td className="px-6 py-3.5 text-right">
                      <StatusBadge status={t.status} />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </PageWrapper>
  );
}
