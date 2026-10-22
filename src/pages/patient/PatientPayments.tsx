import { useState } from 'react';
import { paymentPlans, paymentRecords, currentPatient } from '@/data';
import { Card, CardHeader, Avatar, Badge, StatusBadge, StatCard, SectionHeader, Button, ProgressBar, EmptyState } from '@/components/ui';
import { PageWrapper } from '@/components/Layout';
import { CreditCard, DollarSign, CalendarClock, CheckCircle2, Clock, Receipt, Wallet, Banknote, Building2, TrendingDown } from 'lucide-react';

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

export function PatientPayments() {
  const [expandedPlan, setExpandedPlan] = useState<string | null>(null);

  const myPlans = paymentPlans.filter((p) => p.patientId === currentPatient.id);
  const myRecords = paymentRecords.filter((r) => r.patientId === currentPatient.id);

  const totalOutstanding = myPlans.reduce((s, p) => s + (p.totalAmount - p.paidAmount), 0);
  const totalPaid = myPlans.reduce((s, p) => s + p.paidAmount, 0);
  const overdueAmount = myPlans.reduce(
    (s, p) => s + p.installments.filter((i) => i.status === 'Overdue').reduce((si, i) => si + i.amount, 0),
    0
  );
  const nextInstallment = myPlans
    .flatMap((p) => p.installments.filter((i) => i.status === 'Pending' || i.status === 'Overdue').map((i) => ({ ...i, plan: p })))
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate))[0];

  return (
    <PageWrapper>
      <SectionHeader title="My Payment Plans" subtitle="View your installment schedules, balances, and payment history" />

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Total Paid" value={`$${totalPaid.toLocaleString()}`} icon={<CheckCircle2 className="w-5 h-5" />} color="success" />
        <StatCard label="Outstanding" value={`$${totalOutstanding.toLocaleString()}`} icon={<DollarSign className="w-5 h-5" />} color="warning" />
        <StatCard label="Overdue" value={`$${overdueAmount.toLocaleString()}`} icon={<TrendingDown className="w-5 h-5" />} color="error" />
        <StatCard label="Active Plans" value={String(myPlans.filter((p) => p.status === 'Active').length)} icon={<CreditCard className="w-5 h-5" />} color="secondary" />
      </div>

      {/* Next payment banner */}
      {nextInstallment && (
        <div className={`rounded-2xl p-5 mb-6 flex items-center gap-4 ${
          nextInstallment.status === 'Overdue' ? 'bg-error-50 border border-error-200' : 'bg-gradient-to-r from-secondary-50 to-primary-50 border border-secondary-200/60'
        }`}>
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${
            nextInstallment.status === 'Overdue' ? 'bg-error-100 text-error-600' : 'bg-white text-secondary-600 shadow-sm'
          }`}>
            <CalendarClock className="w-6 h-6" />
          </div>
          <div className="flex-1">
            <p className={`text-sm font-semibold ${nextInstallment.status === 'Overdue' ? 'text-error-800' : 'text-neutral-800'}`}>
              {nextInstallment.status === 'Overdue' ? 'Payment Overdue' : 'Next Payment Due'}
            </p>
            <p className={`text-sm ${nextInstallment.status === 'Overdue' ? 'text-error-600' : 'text-neutral-600'}`}>
              ${nextInstallment.amount.toLocaleString()} for {nextInstallment.plan.treatmentName} — due {nextInstallment.dueDate}
            </p>
          </div>
          <Button variant={nextInstallment.status === 'Overdue' ? 'danger' : 'primary'} size="sm">
            <DollarSign className="w-4 h-4" /> Pay Now
          </Button>
        </div>
      )}

      {/* Payment plans */}
      <div className="space-y-4 mb-6">
        {myPlans.length === 0 ? (
          <Card>
            <EmptyState icon={<CreditCard className="w-6 h-6" />} title="No payment plans" description="You don't have any active installment plans" />
          </Card>
        ) : (
          myPlans.map((plan) => {
            const isExpanded = expandedPlan === plan.id;
            const paidCount = plan.installments.filter((i) => i.status === 'Paid').length;
            return (
              <Card key={plan.id} className="overflow-hidden">
                <button
                  onClick={() => setExpandedPlan(isExpanded ? null : plan.id)}
                  className="w-full p-5 text-left hover:bg-neutral-50/50 transition-colors"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <Avatar src={plan.patientAvatar} alt={plan.patientName} size="md" />
                      <div>
                        <p className="font-semibold text-neutral-900">{plan.treatmentName}</p>
                        <p className="text-xs text-neutral-500">{plan.doctorName} · {plan.frequency} installments</p>
                      </div>
                    </div>
                    <StatusBadge status={plan.status} />
                  </div>

                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="text-neutral-500">Payment Progress</span>
                    <span className="font-medium text-neutral-700">
                      ${plan.paidAmount.toLocaleString()} of ${plan.totalAmount.toLocaleString()}
                    </span>
                  </div>
                  <ProgressBar value={plan.paidAmount} max={plan.totalAmount} color="primary" />

                  <div className="flex items-center gap-4 mt-3 text-xs text-neutral-400">
                    <span>{paidCount}/{plan.installmentCount} installments paid</span>
                    <span>·</span>
                    <span>${(plan.totalAmount - plan.paidAmount).toLocaleString()} remaining</span>
                  </div>
                </button>

                {isExpanded && (
                  <div className="border-t border-neutral-100 p-5 animate-fade-in">
                    <p className="text-sm font-medium text-neutral-700 mb-3">Installment Schedule</p>
                    <div className="space-y-2">
                      {plan.installments.map((inst, i) => {
                        const MethodIcon = inst.method ? methodIcons[inst.method] : null;
                        return (
                          <div key={inst.id} className={`flex items-center gap-4 p-3.5 rounded-xl border ${
                            inst.status === 'Paid' ? 'border-success-200 bg-success-50/50'
                            : inst.status === 'Overdue' ? 'border-error-200 bg-error-50/50'
                            : 'border-neutral-200'
                          }`}>
                            <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                              inst.status === 'Paid' ? 'bg-success-100 text-success-600'
                              : inst.status === 'Overdue' ? 'bg-error-100 text-error-600'
                              : 'bg-neutral-100 text-neutral-400'
                            }`}>
                              {inst.status === 'Paid' ? <CheckCircle2 className="w-4 h-4" /> : <span className="text-xs font-bold">{i + 1}</span>}
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium text-neutral-800">Installment {i + 1} of {plan.installmentCount}</p>
                              <p className="text-xs text-neutral-400">
                                Due: {inst.dueDate}
                                {inst.paidDate && ` · Paid: ${inst.paidDate}`}
                              </p>
                            </div>
                            {MethodIcon && inst.method && (
                              <div className={`w-7 h-7 rounded-lg flex items-center justify-center ${methodColors[inst.method] || ''}`}>
                                <MethodIcon className="w-3.5 h-3.5" />
                              </div>
                            )}
                            <span className="text-sm font-bold text-neutral-900">${inst.amount.toLocaleString()}</span>
                            <StatusBadge status={inst.status} />
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </Card>
            );
          })
        )}
      </div>

      {/* Payment history */}
      <Card>
        <CardHeader title="Payment History" subtitle={`${myRecords.length} payments`} />
        {myRecords.length === 0 ? (
          <EmptyState icon={<Receipt className="w-6 h-6" />} title="No payments yet" />
        ) : (
          <div className="divide-y divide-neutral-50">
            {myRecords.map((r) => {
              const MethodIcon = methodIcons[r.method] || Wallet;
              return (
                <div key={r.id} className="flex items-center gap-4 p-4 hover:bg-neutral-50 transition-colors">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${methodColors[r.method] || 'bg-neutral-100 text-neutral-600'}`}>
                    <MethodIcon className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-neutral-800">{r.description}</p>
                    <p className="text-xs text-neutral-400">{r.date} · {r.method}</p>
                  </div>
                  <span className="text-sm font-bold text-success-600">+${r.amount.toLocaleString()}</span>
                  <CheckCircle2 className="w-4 h-4 text-success-500" />
                </div>
              );
            })}
          </div>
        )}
      </Card>
    </PageWrapper>
  );
}
