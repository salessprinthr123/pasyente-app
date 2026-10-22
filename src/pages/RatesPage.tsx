import { useState, useMemo } from 'react';
import { rates, doctors } from '@/data';
import { Card, CardHeader, Avatar, Badge, SectionHeader, Button, Select, Input, Modal, StatCard } from '@/components/ui';
import { PageWrapper } from '@/components/Layout';
import { Tag, Plus, DollarSign, Building2, Stethoscope, Pencil, Trash2 } from 'lucide-react';

export function RatesPage() {
  const [doctorFilter, setDoctorFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [showModal, setShowModal] = useState(false);

  const filtered = useMemo(() => {
    return rates.filter((r) => {
      if (doctorFilter !== 'all' && r.doctorName !== doctors.find((d) => d.id === doctorFilter)?.name) return false;
      if (categoryFilter !== 'all' && r.category !== categoryFilter) return false;
      return true;
    });
  }, [doctorFilter, categoryFilter]);

  const totalAvg = Math.round(rates.reduce((s, r) => s + r.total, 0) / rates.length);
  const consultAvg = Math.round(rates.filter(r => r.category === 'Consultation').reduce((s, r) => s + r.total, 0) / rates.filter(r => r.category === 'Consultation').length);
  const procAvg = Math.round(rates.filter(r => r.category === 'Procedure').reduce((s, r) => s + r.total, 0) / rates.filter(r => r.category === 'Procedure').length);

  const categoryColors: Record<string, 'info' | 'primary' | 'warning' | 'neutral'> = {
    Consultation: 'info',
    Procedure: 'warning',
    'Lab Test': 'neutral',
    'Follow-up': 'primary',
  };

  return (
    <PageWrapper>
      <SectionHeader
        title="Rates & Fees"
        subtitle="Doctor professional fees, hospital rates, and service charges"
        action={<Button onClick={() => setShowModal(true)}><Plus className="w-4 h-4" /> Add Rate</Button>}
      />

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Total Services" value={String(rates.length)} icon={<Tag className="w-5 h-5" />} color="primary" />
        <StatCard label="Avg. Service Fee" value={`$${totalAvg}`} icon={<DollarSign className="w-5 h-5" />} color="success" />
        <StatCard label="Avg. Consultation" value={`$${consultAvg}`} icon={<Stethoscope className="w-5 h-5" />} color="secondary" />
        <StatCard label="Avg. Procedure" value={`$${procAvg}`} icon={<Building2 className="w-5 h-5" />} color="accent" />
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-5">
        <div className="flex-1">
          <Select
            value={doctorFilter}
            onChange={setDoctorFilter}
            options={[
              { value: 'all', label: 'All Doctors' },
              ...doctors.map((d) => ({ value: d.id, label: d.name })),
            ]}
          />
        </div>
        <div className="flex-1">
          <Select
            value={categoryFilter}
            onChange={setCategoryFilter}
            options={[
              { value: 'all', label: 'All Categories' },
              { value: 'Consultation', label: 'Consultation' },
              { value: 'Procedure', label: 'Procedure' },
              { value: 'Lab Test', label: 'Lab Test' },
              { value: 'Follow-up', label: 'Follow-up' },
            ]}
          />
        </div>
      </div>

      {/* Rates table */}
      <Card>
        <CardHeader title="Service Rates" subtitle={`${filtered.length} services`} />
        <div className="overflow-x-auto scrollbar-thin">
          <table className="w-full">
            <thead>
              <tr className="border-b border-neutral-100">
                <th className="text-left text-xs font-medium text-neutral-400 px-6 py-3">Service</th>
                <th className="text-left text-xs font-medium text-neutral-400 py-3 hidden md:table-cell">Category</th>
                <th className="text-left text-xs font-medium text-neutral-400 py-3 hidden sm:table-cell">Doctor</th>
                <th className="text-right text-xs font-medium text-neutral-400 py-3 hidden lg:table-cell">Hospital Rate</th>
                <th className="text-right text-xs font-medium text-neutral-400 py-3 hidden lg:table-cell">Professional Fee</th>
                <th className="text-right text-xs font-medium text-neutral-400 py-3">Total</th>
                <th className="text-right text-xs font-medium text-neutral-400 px-6 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-50">
              {filtered.map((r) => (
                <tr key={r.id} className="hover:bg-neutral-50/50 transition-colors group">
                  <td className="px-6 py-3.5">
                    <span className="text-sm font-medium text-neutral-800">{r.service}</span>
                  </td>
                  <td className="py-3.5 hidden md:table-cell">
                    <Badge variant={categoryColors[r.category] || 'neutral'} size="xs">{r.category}</Badge>
                  </td>
                  <td className="py-3.5 hidden sm:table-cell">
                    <span className="text-sm text-neutral-600">{r.doctorName}</span>
                  </td>
                  <td className="py-3.5 text-right hidden lg:table-cell">
                    <span className="text-sm text-neutral-500">${r.hospitalRate}</span>
                  </td>
                  <td className="py-3.5 text-right hidden lg:table-cell">
                    <span className="text-sm text-neutral-500">${r.professionalFee}</span>
                  </td>
                  <td className="py-3.5 text-right">
                    <span className="text-sm font-bold text-neutral-900">${r.total}</span>
                  </td>
                  <td className="px-6 py-3.5 text-right">
                    <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="w-7 h-7 rounded-lg hover:bg-neutral-100 flex items-center justify-center text-neutral-400 hover:text-secondary-600 transition-colors">
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button className="w-7 h-7 rounded-lg hover:bg-neutral-100 flex items-center justify-center text-neutral-400 hover:text-error-600 transition-colors">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Add Rate Modal */}
      <Modal open={showModal} onClose={() => setShowModal(false)} title="Add Service Rate">
        <div className="space-y-4">
          <Input label="Service Name" placeholder="e.g. Echocardiogram" />
          <div className="grid grid-cols-2 gap-4">
            <Select label="Category" options={[
              { value: 'consultation', label: 'Consultation' },
              { value: 'procedure', label: 'Procedure' },
              { value: 'lab', label: 'Lab Test' },
              { value: 'followup', label: 'Follow-up' },
            ]} />
            <Select label="Doctor" options={doctors.map((d) => ({ value: d.id, label: d.name }))} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Input label="Hospital Rate ($)" type="number" placeholder="0" />
            <Input label="Professional Fee ($)" type="number" placeholder="0" />
          </div>
          <div className="flex gap-3 pt-2">
            <Button variant="outline" onClick={() => setShowModal(false)} className="flex-1">Cancel</Button>
            <Button onClick={() => setShowModal(false)} className="flex-1">Add Rate</Button>
          </div>
        </div>
      </Modal>
    </PageWrapper>
  );
}
