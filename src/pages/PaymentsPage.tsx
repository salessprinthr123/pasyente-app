import { useState, useMemo } from 'react';
import { paymentPlans as initialPlans, paymentRecords as initialRecords, patients, doctors } from '@/data';
import type { PaymentPlan, PaymentRecord, Installment } from '@/types';
import { Card, CardHeader, Avatar, Badge, StatusBadge, StatCard, SectionHeader, Button, Select, Input, Modal, EmptyState, ProgressBar } from '@/components/ui';
import { PageWrapper } from '@/components/Layout';
import {
  CreditCard,
  DollarSign,
  CalendarClock,
  CheckCircle2,
  Plus,
  Receipt,
  Wallet,
  Banknote,
  Building2,
  TrendingDown,
  Layers,
  CircleDollarSign,
} from 'lucide-react';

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

export function PaymentsPage() {
  const [plans, setPlans] = useState<PaymentPlan[]>(initialPlans);
  const [records, setRecords] = useState<PaymentRecord[]>(initialRecords);
  const [tab, setTab] = useState<'plans' | 'direct'>('plans');
  const [showPlanModal, setShowPlanModal] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showRecordModal, setShowRecordModal] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<PaymentPlan | null>(null);
  const [payInstallment, setPayInstallment] = useState<{ plan: PaymentPlan; installment: Installment } | null>(null);

  const [planForm, setPlanForm] = useState({
    patientId: '',
    treatmentName: '',
    totalAmount: '',
    installmentCount: '3',
    frequency: 'Monthly',
  });
  const [paymentForm, setPaymentForm] = useState({
    method: 'Cash',
    amount: '',
  });
  const [recordForm, setRecordForm] = useState({
    patientId: '',
    amount: '',
    method: 'Cash',
    description: '',
  });

  const totalOutstanding = plans.reduce((s, p) => s + (p.totalAmount - p.paidAmount), 0);
  const totalCollected = plans.reduce((s, p) => s + p.paidAmount, 0);
  const overdueAmount = plans.reduce(
    (s, p) => s + p.installments.filter((i) => i.status === 'Overdue').reduce((si, i) => si + i.amount, 0),
    0
  );
  const activePlans = plans.filter((p) => p.status === 'Active').length;

  const handleRecordPayment = () => {
    if (!payInstallment) return;
    const { plan, installment } = payInstallment;
    const method = paymentForm.method as PaymentRecord['method'];

    setPlans((prev) =>
      prev.map((p) => {
        if (p.id !== plan.id) return p;
        const newInstallments = p.installments.map((inst) =>
          inst.id === installment.id
            ? { ...inst, status: 'Paid' as const, paidDate: '2026-09-04', method: method as Installment['method'] }
            : inst
        );
        const newPaid = p.paidAmount + installment.amount;
        const allPaid = newInstallments.every((i) => i.status === 'Paid');
        return {
          ...p,
          installments: newInstallments,
          paidAmount: newPaid,
          status: allPaid ? ('Completed' as const) : p.status,
        };
      })
    );

    const newRecord: PaymentRecord = {
      id: `pr${Date.now()}`,
      patientId: plan.patientId,
      patientName: plan.patientName,
      patientAvatar: plan.patientAvatar,
      amount: installment.amount,
      date: '2026-09-04',
      method,
      description: `Installment payment — ${plan.treatmentName}`,
      planId: plan.id,
      doctorName: plan.doctorName,
    };
    setRecords((prev) => [newRecord, ...prev]);
    setPayInstallment(null);
    setPaymentForm({ method: 'Cash', amount: '' });
  };

  const handleDirectRecord = () => {
    const patient = patients.find((p) => p.id === recordForm.patientId);
    if (!patient) return;
    const newRecord: PaymentRecord = {
      id: `pr${Date.now()}`,
      patientId: patient.id,
      patientName: patient.name,
      patientAvatar: patient.avatar,
      amount: Number(recordForm.amount),
      date: '2026-09-04',
      method: recordForm.method as PaymentRecord['method'],
      description: recordForm.description || 'Direct payment',
      planId: null,
      doctorName: 'Dr. Sarah Mitchell',
    };
    setRecords((prev) => [newRecord, ...prev]);
    setShowRecordModal(false);
    setRecordForm({ patientId: '', amount: '', method: 'Cash', description: '' });
  };

  const handleCreatePlan = () => {
    const patient = patients.find((p) => p.id === planForm.patientId);
    if (!patient) return;
    const total = Number(planForm.totalAmount);
    const count = Number(planForm.installmentCount);
    const perInstallment = Math.round(total / count);
    const today = new Date('2026-09-04');

    const installments: Installment[] = Array.from({ length: count }, (_, i) => {
      const due = new Date(today);
      if (planForm.frequency === 'Weekly') due.setDate(due.getDate() + i * 7);
      else if (planForm.frequency === 'Bi-weekly') due.setDate(due.getDate() + i * 14);
      else due.setMonth(due.getMonth() + i);
      return {
        id: `in${Date.now()}-${i}`,
        amount: perInstallment,
        dueDate: due.toISOString().slice(0, 10),
        paidDate: null,
        status: 'Pending',
        method: null,
      };
    });

    const newPlan: PaymentPlan = {
      id: `pp${Date.now()}`,
      patientId: patient.id,
      patientName: patient.name,
      patientAvatar: patient.avatar,
      treatmentName: planForm.treatmentName,
      doctorName: 'Dr. Sarah Mitchell',
      totalAmount: total,
      paidAmount: 0,
      installmentCount: count,
      installments,
      status: 'Active',
      createdAt: '2026-09-04',
      frequency: planForm.frequency as PaymentPlan['frequency'],
    };
    setPlans((prev) => [newPlan, ...prev]);
    setShowPlanModal(false);
    setPlanForm({ patientId: '', treatmentName: '', totalAmount: '', installmentCount: '3', frequency: 'Monthly' });
  };

  const selectedPlanDetail = plans.find((p) => p.id === selectedPlan?.id) || null;

  return (
    <PageWrapper>
      <SectionHeader
        title="Payments"
        subtitle="Record direct payments and manage staggered installment plans"
        action={
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => setShowRecordModal(true)}>
              <Receipt className="w-4 h-4" /> Record Payment
            </Button>
            <Button onClick={() => setShowPlanModal(true)}>
              <Plus className="w-4 h-4" /> Installment Plan
            </Button>
          </div>
        }
      />

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Total Collected" value={`$${totalCollected.toLocaleString()}`} icon={<DollarSign className="w-5 h-5" />} trend="22%" trendUp color="success" />
        <StatCard label="Outstanding" value={`$${totalOutstanding.toLocaleString()}`} icon={<CalendarClock className="w-5 h-5" />} color="warning" />
        <StatCard label="Overdue" value={`$${overdueAmount.toLocaleString()}`} icon={<TrendingDown className="w-5 h-5" />} trendUp={false} color="error" />
        <StatCard label="Active Plans" value={String(activePlans)} icon={<Layers className="w-5 h-5" />} color="secondary" />
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 mb-5 p-1 bg-neutral-100 rounded-lg w-fit">
        <button
          onClick={() => setTab('plans')}
          className={`px-4 py-2 text-sm font-medium rounded-md transition-all ${tab === 'plans' ? 'bg-white text-neutral-900 shadow-sm' : 'text-neutral-500'}`}
        >
          Installment Plans
        </button>
        <button
          onClick={() => setTab('direct')}
          className={`px-4 py-2 text-sm font-medium rounded-md transition-all ${tab === 'direct' ? 'bg-white text-neutral-900 shadow-sm' : 'text-neutral-500'}`}
        >
          Direct Payments
        </button>
      </div>

      {tab === 'plans' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {plans.map((plan) => {
            const paidCount = plan.installments.filter((i) => i.status === 'Paid').length;
            const progressPct = (plan.paidAmount / plan.totalAmount) * 100;
            const nextDue = plan.installments.find((i) => i.status === 'Pending' || i.status === 'Overdue');
            return (
              <Card key={plan.id} className="p-5 hover:shadow-md transition-shadow group">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <Avatar src={plan.patientAvatar} alt={plan.patientName} size="md" />
                    <div>
                      <p className="font-semibold text-neutral-900">{plan.patientName}</p>
                      <p className="text-xs text-neutral-500">{plan.treatmentName}</p>
                    </div>
                  </div>
                  <StatusBadge status={plan.status} />
                </div>

                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="text-neutral-500">Progress</span>
                  <span className="font-medium text-neutral-700">${plan.paidAmount.toLocaleString()} / ${plan.totalAmount.toLocaleString()}</span>
                </div>
                <ProgressBar value={plan.paidAmount} max={plan.totalAmount} color="primary" />

                <div className="grid grid-cols-3 gap-3 mt-4 mb-4">
                  <div className="text-center p-2.5 rounded-lg bg-neutral-50">
                    <p className="text-xs text-neutral-400">Installments</p>
                    <p className="text-sm font-bold text-neutral-800 mt-0.5">{paidCount}/{plan.installmentCount}</p>
                  </div>
                  <div className="text-center p-2.5 rounded-lg bg-neutral-50">
                    <p className="text-xs text-neutral-400">Frequency</p>
                    <p className="text-sm font-bold text-neutral-800 mt-0.5">{plan.frequency}</p>
                  </div>
                  <div className="text-center p-2.5 rounded-lg bg-neutral-50">
                    <p className="text-xs text-neutral-400">Per Installment</p>
                    <p className="text-sm font-bold text-neutral-800 mt-0.5">${Math.round(plan.totalAmount / plan.installmentCount)}</p>
                  </div>
                </div>

                {nextDue && (
                  <div className={`flex items-center gap-2 p-2.5 rounded-lg mb-4 text-sm ${
                    nextDue.status === 'Overdue' ? 'bg-error-50 text-error-700' : 'bg-warning-50 text-warning-700'
                  }`}>
                    <CalendarClock className="w-4 h-4 flex-shrink-0" />
                    <span className="flex-1">
                      {nextDue.status === 'Overdue' ? 'Overdue' : 'Next due'}: ${nextDue.amount} on {nextDue.dueDate}
                    </span>
                  </div>
                )}

                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="flex-1" onClick={() => setSelectedPlan(plan)}>
                    <Layers className="w-3.5 h-3.5" /> View Plan
                  </Button>
                  {nextDue && nextDue.status !== 'Paid' && (
                    <Button size="sm" onClick={() => setPayInstallment({ plan, installment: nextDue })}>
                      <DollarSign className="w-3.5 h-3.5" /> Record Payment
                    </Button>
                  )}
                </div>
              </Card>
            );
          })}
        </div>
      ) : (
        <Card>
          <CardHeader title="Direct Payment Records" subtitle={`${records.length} payments recorded`} />
          <div className="overflow-x-auto scrollbar-thin">
            <table className="w-full">
              <thead>
                <tr className="border-b border-neutral-100">
                  <th className="text-left text-xs font-medium text-neutral-400 px-6 py-3">Patient</th>
                  <th className="text-left text-xs font-medium text-neutral-400 py-3 hidden md:table-cell">Description</th>
                  <th className="text-left text-xs font-medium text-neutral-400 py-3 hidden sm:table-cell">Method</th>
                  <th className="text-left text-xs font-medium text-neutral-400 py-3 hidden lg:table-cell">Date</th>
                  <th className="text-right text-xs font-medium text-neutral-400 px-6 py-3">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-50">
                {records.map((r) => {
                  const MethodIcon = methodIcons[r.method] || Wallet;
                  return (
                    <tr key={r.id} className="hover:bg-neutral-50/50 transition-colors">
                      <td className="px-6 py-3.5">
                        <div className="flex items-center gap-3">
                          <Avatar src={r.patientAvatar} alt={r.patientName} size="sm" />
                          <span className="text-sm font-medium text-neutral-800">{r.patientName}</span>
                        </div>
                      </td>
                      <td className="py-3.5 hidden md:table-cell">
                        <span className="text-sm text-neutral-600">{r.description}</span>
                        {r.planId && <Badge variant="info" size="xs"><span className="ml-0">Installment</span></Badge>}
                      </td>
                      <td className="py-3.5 hidden sm:table-cell">
                        <div className="flex items-center gap-2">
                          <div className={`w-7 h-7 rounded-lg flex items-center justify-center ${methodColors[r.method] || ''}`}>
                            <MethodIcon className="w-3.5 h-3.5" />
                          </div>
                          <span className="text-sm text-neutral-600">{r.method}</span>
                        </div>
                      </td>
                      <td className="py-3.5 hidden lg:table-cell">
                        <span className="text-sm text-neutral-500">{r.date}</span>
                      </td>
                      <td className="px-6 py-3.5 text-right">
                        <span className="text-sm font-bold text-neutral-900">${r.amount.toLocaleString()}</span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {/* Installment Plan Details Modal */}
      <Modal open={!!selectedPlan} onClose={() => setSelectedPlan(null)} title="Installment Plan Details" size="lg">
        {selectedPlanDetail && (
          <div className="space-y-5">
            <div className="flex items-center gap-4 p-4 rounded-xl bg-neutral-50">
              <Avatar src={selectedPlanDetail.patientAvatar} alt={selectedPlanDetail.patientName} size="lg" />
              <div className="flex-1">
                <p className="text-lg font-semibold text-neutral-900">{selectedPlanDetail.patientName}</p>
                <p className="text-sm text-neutral-500">{selectedPlanDetail.treatmentName}</p>
                <p className="text-xs text-neutral-400 mt-1">{selectedPlanDetail.doctorName} · Created {selectedPlanDetail.createdAt}</p>
              </div>
              <StatusBadge status={selectedPlanDetail.status} />
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="p-4 rounded-xl bg-primary-50 text-center">
                <p className="text-xs text-primary-600 font-medium">Total</p>
                <p className="text-2xl font-bold text-primary-700 mt-1">${selectedPlanDetail.totalAmount.toLocaleString()}</p>
              </div>
              <div className="p-4 rounded-xl bg-success-50 text-center">
                <p className="text-xs text-success-600 font-medium">Paid</p>
                <p className="text-2xl font-bold text-success-700 mt-1">${selectedPlanDetail.paidAmount.toLocaleString()}</p>
              </div>
              <div className="p-4 rounded-xl bg-warning-50 text-center">
                <p className="text-xs text-warning-600 font-medium">Remaining</p>
                <p className="text-2xl font-bold text-warning-700 mt-1">${(selectedPlanDetail.totalAmount - selectedPlanDetail.paidAmount).toLocaleString()}</p>
              </div>
            </div>

            <div>
              <p className="text-sm font-medium text-neutral-700 mb-3">Installment Schedule</p>
              <div className="space-y-2">
                {selectedPlanDetail.installments.map((inst, i) => {
                  const MethodIcon = inst.method ? methodIcons[inst.method] : null;
                  return (
                    <div key={inst.id} className={`flex items-center gap-4 p-3.5 rounded-xl border transition-colors ${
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
                        <p className="text-sm font-medium text-neutral-800">Installment {i + 1} of {selectedPlanDetail.installmentCount}</p>
                        <p className="text-xs text-neutral-400">Due: {inst.dueDate}{inst.paidDate ? ` · Paid: ${inst.paidDate}` : ''}</p>
                      </div>
                      {MethodIcon && (
                        <div className={`w-7 h-7 rounded-lg flex items-center justify-center ${methodColors[inst.method!] || ''}`}>
                          <MethodIcon className="w-3.5 h-3.5" />
                        </div>
                      )}
                      <span className="text-sm font-bold text-neutral-900">${inst.amount.toLocaleString()}</span>
                      <StatusBadge status={inst.status} />
                      {inst.status !== 'Paid' && (
                        <Button
                          size="sm"
                          onClick={() => {
                            setPayInstallment({ plan: selectedPlanDetail, installment: inst });
                            setSelectedPlan(null);
                          }}
                        >
                          Record
                        </Button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </Modal>

      {/* Record Payment Modal */}
      <Modal open={!!payInstallment} onClose={() => setPayInstallment(null)} title="Record Installment Payment">
        {payInstallment && (
          <div className="space-y-4">
            <div className="flex items-center gap-3 p-4 rounded-xl bg-neutral-50">
              <Avatar src={payInstallment.plan.patientAvatar} alt={payInstallment.plan.patientName} size="md" />
              <div className="flex-1">
                <p className="font-semibold text-neutral-900">{payInstallment.plan.patientName}</p>
                <p className="text-sm text-neutral-500">{payInstallment.plan.treatmentName}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-3 rounded-lg bg-neutral-50">
                <p className="text-xs text-neutral-400">Installment</p>
                <p className="text-sm font-medium text-neutral-800">
                  {payInstallment.plan.installments.findIndex((i) => i.id === payInstallment.installment.id) + 1} of {payInstallment.plan.installmentCount}
                </p>
              </div>
              <div className="p-3 rounded-lg bg-primary-50">
                <p className="text-xs text-primary-600">Amount Due</p>
                <p className="text-lg font-bold text-primary-700">${payInstallment.installment.amount.toLocaleString()}</p>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1.5">Payment Method</label>
              <div className="grid grid-cols-2 gap-2">
                {(['Cash', 'Card', 'Bank Transfer', 'Insurance'] as const).map((m) => {
                  const Icon = methodIcons[m] || Wallet;
                  return (
                    <button
                      key={m}
                      onClick={() => setPaymentForm({ ...paymentForm, method: m })}
                      className={`flex items-center gap-2 p-3 rounded-lg border text-sm font-medium transition-all ${
                        paymentForm.method === m
                          ? 'border-primary-400 bg-primary-50 text-primary-700'
                          : 'border-neutral-200 text-neutral-600 hover:bg-neutral-50'
                      }`}
                    >
                      <Icon className="w-4 h-4" /> {m}
                    </button>
                  );
                })}
              </div>
            </div>

            <Input
              label="Amount Received"
              type="number"
              value={paymentForm.amount}
              onChange={(v) => setPaymentForm({ ...paymentForm, amount: v })}
              placeholder={String(payInstallment.installment.amount)}
            />

            <div className="flex gap-3 pt-2">
              <Button variant="outline" onClick={() => setPayInstallment(null)} className="flex-1">Cancel</Button>
              <Button onClick={handleRecordPayment} className="flex-1">
                <CheckCircle2 className="w-4 h-4" /> Confirm Payment
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* Create Installment Plan Modal */}
      <Modal open={showPlanModal} onClose={() => setShowPlanModal(false)} title="Create Installment Plan" size="lg">
        <div className="space-y-4">
          <Select
            label="Patient"
            value={planForm.patientId}
            onChange={(v) => setPlanForm({ ...planForm, patientId: v })}
            options={[
              { value: '', label: 'Select patient...' },
              ...patients.map((p) => ({ value: p.id, label: `${p.name} (${p.age}y, ${p.gender})` })),
            ]}
          />
          <Input
            label="Treatment / Procedure Name"
            placeholder="e.g. Dental Implant, Root Canal Therapy"
            value={planForm.treatmentName}
            onChange={(v) => setPlanForm({ ...planForm, treatmentName: v })}
          />
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Total Amount ($)"
              type="number"
              placeholder="5000"
              value={planForm.totalAmount}
              onChange={(v) => setPlanForm({ ...planForm, totalAmount: v })}
            />
            <Input
              label="Number of Installments"
              type="number"
              placeholder="5"
              value={planForm.installmentCount}
              onChange={(v) => setPlanForm({ ...planForm, installmentCount: v })}
            />
          </div>
          <Select
            label="Payment Frequency"
            value={planForm.frequency}
            onChange={(v) => setPlanForm({ ...planForm, frequency: v })}
            options={[
              { value: 'Weekly', label: 'Weekly' },
              { value: 'Bi-weekly', label: 'Bi-weekly' },
              { value: 'Monthly', label: 'Monthly' },
            ]}
          />
          {planForm.totalAmount && planForm.installmentCount && (
            <div className="p-4 rounded-xl bg-primary-50 flex items-center gap-3">
              <CircleDollarSign className="w-5 h-5 text-primary-600" />
              <div>
                <p className="text-xs text-primary-600">Per installment</p>
                <p className="text-lg font-bold text-primary-700">
                  ${Math.round(Number(planForm.totalAmount) / Number(planForm.installmentCount)).toLocaleString()}
                  <span className="text-sm font-normal text-primary-500"> × {planForm.installmentCount}</span>
                </p>
              </div>
            </div>
          )}
          <div className="flex gap-3 pt-2">
            <Button variant="outline" onClick={() => setShowPlanModal(false)} className="flex-1">Cancel</Button>
            <Button onClick={handleCreatePlan} className="flex-1" disabled={!planForm.patientId || !planForm.treatmentName || !planForm.totalAmount}>
              <Layers className="w-4 h-4" /> Create Plan
            </Button>
          </div>
        </div>
      </Modal>

      {/* Direct Payment Record Modal */}
      <Modal open={showRecordModal} onClose={() => setShowRecordModal(false)} title="Record Direct Payment">
        <div className="space-y-4">
          <Select
            label="Patient"
            value={recordForm.patientId}
            onChange={(v) => setRecordForm({ ...recordForm, patientId: v })}
            options={[
              { value: '', label: 'Select patient...' },
              ...patients.map((p) => ({ value: p.id, label: `${p.name}` })),
            ]}
          />
          <Input
            label="Amount ($)"
            type="number"
            placeholder="250"
            value={recordForm.amount}
            onChange={(v) => setRecordForm({ ...recordForm, amount: v })}
          />
          <Input
            label="Description"
            placeholder="e.g. Consultation fee, Lab work"
            value={recordForm.description}
            onChange={(v) => setRecordForm({ ...recordForm, description: v })}
          />
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-1.5">Payment Method</label>
            <div className="grid grid-cols-2 gap-2">
              {(['Cash', 'Card', 'Bank Transfer', 'Insurance'] as const).map((m) => {
                const Icon = methodIcons[m] || Wallet;
                return (
                  <button
                    key={m}
                    onClick={() => setRecordForm({ ...recordForm, method: m })}
                    className={`flex items-center gap-2 p-3 rounded-lg border text-sm font-medium transition-all ${
                      recordForm.method === m
                        ? 'border-primary-400 bg-primary-50 text-primary-700'
                        : 'border-neutral-200 text-neutral-600 hover:bg-neutral-50'
                    }`}
                  >
                    <Icon className="w-4 h-4" /> {m}
                  </button>
                );
              })}
            </div>
          </div>
          <div className="flex gap-3 pt-2">
            <Button variant="outline" onClick={() => setShowRecordModal(false)} className="flex-1">Cancel</Button>
            <Button onClick={handleDirectRecord} className="flex-1" disabled={!recordForm.patientId || !recordForm.amount}>
              <CheckCircle2 className="w-4 h-4" /> Record Payment
            </Button>
          </div>
        </div>
      </Modal>
    </PageWrapper>
  );
}
