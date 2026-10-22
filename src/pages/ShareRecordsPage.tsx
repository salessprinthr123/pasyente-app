import { useState } from 'react';
import { sharedRecords } from '@/data';
import { Card, CardHeader, Avatar, Badge, StatusBadge, SectionHeader, Button, StatCard, Modal, Input, Select } from '@/components/ui';
import { PageWrapper } from '@/components/Layout';
import { Share2, Link2, Shield, Clock, FileText, Plus, Copy, Eye, Ban, CheckCircle2 } from 'lucide-react';

export function ShareRecordsPage() {
  const [showModal, setShowModal] = useState(false);

  const active = sharedRecords.filter((s) => s.status === 'Active').length;
  const expired = sharedRecords.filter((s) => s.status === 'Expired').length;
  const revoked = sharedRecords.filter((s) => s.status === 'Revoked').length;
  const totalRecords = sharedRecords.reduce((s, r) => s + r.records.length, 0);

  return (
    <PageWrapper>
      <SectionHeader
        title="Shareable Patient Records"
        subtitle="Securely share selected medical records with other healthcare providers"
        action={<Button onClick={() => setShowModal(true)}><Plus className="w-4 h-4" /> Share Records</Button>}
      />

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Active Shares" value={String(active)} icon={<Share2 className="w-5 h-5" />} color="success" />
        <StatCard label="Records Shared" value={String(totalRecords)} icon={<FileText className="w-5 h-5" />} color="primary" />
        <StatCard label="Expired" value={String(expired)} icon={<Clock className="w-5 h-5" />} color="warning" />
        <StatCard label="Revoked" value={String(revoked)} icon={<Ban className="w-5 h-5" />} color="error" />
      </div>

      {/* Security banner */}
      <div className="bg-gradient-to-r from-secondary-50 to-primary-50 border border-secondary-200/60 rounded-2xl p-5 mb-6 flex items-center gap-4">
        <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center flex-shrink-0 shadow-sm">
          <Shield className="w-6 h-6 text-secondary-600" />
        </div>
        <div className="flex-1">
          <p className="text-sm font-semibold text-neutral-800">End-to-end encrypted sharing</p>
          <p className="text-xs text-neutral-500 mt-0.5">All shared records are encrypted and access-logged. Recipients receive a secure, time-limited link.</p>
        </div>
      </div>

      {/* Shared records list */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {sharedRecords.map((s) => (
          <Card key={s.id} className="p-5 hover:shadow-md transition-shadow group">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <Avatar src={s.patientAvatar} alt={s.patientName} size="md" />
                <div>
                  <p className="font-semibold text-neutral-900">{s.patientName}</p>
                  <p className="text-xs text-neutral-400">Shared on {s.date}</p>
                </div>
              </div>
              <StatusBadge status={s.status} />
            </div>

            <div className="bg-neutral-50 rounded-xl p-3 mb-3">
              <p className="text-xs text-neutral-400 mb-1">Shared with</p>
              <p className="text-sm font-medium text-neutral-800">{s.sharedWith}</p>
              <p className="text-xs text-neutral-500">{s.sharedWithRole}</p>
            </div>

            <div className="flex flex-wrap gap-1.5 mb-4">
              {s.records.map((r, i) => (
                <Badge key={i} variant="info" size="xs">
                  <FileText className="w-2.5 h-2.5" /> {r}
                </Badge>
              ))}
            </div>

            <div className="flex items-center justify-between text-xs text-neutral-400 mb-4">
              <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> Expires: {s.expiry}</span>
            </div>

            <div className="flex gap-2">
              {s.status === 'Active' && (
                <>
                  <Button variant="outline" size="sm" className="flex-1">
                    <Link2 className="w-3.5 h-3.5" /> Copy Link
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Eye className="w-3.5 h-3.5" />
                  </Button>
                  <Button variant="ghost" size="sm" className="text-error-600 hover:bg-error-50">
                    <Ban className="w-3.5 h-3.5" />
                  </Button>
                </>
              )}
              {s.status !== 'Active' && (
                <Button variant="ghost" size="sm" className="flex-1">View Details</Button>
              )}
            </div>
          </Card>
        ))}
      </div>

      {/* Share Records Modal */}
      <Modal open={showModal} onClose={() => setShowModal(false)} title="Share Medical Records" size="lg">
        <div className="space-y-4">
          <Select label="Select Patient" options={[
            { value: 'p1', label: 'John Anderson' },
            { value: 'p2', label: 'Maria Garcia' },
            { value: 'p3', label: 'Robert Kim' },
          ]} />
          <Input label="Share with (Doctor / Hospital)" placeholder="Dr. Name or Hospital Name" />
          <Input label="Recipient Role / Department" placeholder="e.g. Cardiologist, Cardiology Dept" />

          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-2">Select Records to Share</label>
            <div className="space-y-2 max-h-40 overflow-y-auto scrollbar-thin">
              {['Lipid Panel Results', 'ECG Results', 'Chest X-Ray', 'Consultation Notes', 'Medication List', 'Blood Pressure Log'].map((r) => (
                <label key={r} className="flex items-center gap-3 p-3 rounded-lg border border-neutral-200 hover:bg-neutral-50 cursor-pointer transition-colors">
                  <input type="checkbox" className="w-4 h-4 rounded text-primary-600 focus:ring-primary-500" />
                  <FileText className="w-4 h-4 text-neutral-400" />
                  <span className="text-sm text-neutral-700">{r}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Input label="Expiry Date" type="date" />
            <Select label="Access Level" options={[
              { value: 'view', label: 'View Only' },
              { value: 'download', label: 'View & Download' },
            ]} />
          </div>

          <div className="flex gap-3 pt-2">
            <Button variant="outline" onClick={() => setShowModal(false)} className="flex-1">Cancel</Button>
            <Button onClick={() => setShowModal(false)} className="flex-1">
              <Share2 className="w-4 h-4" /> Generate Secure Link
            </Button>
          </div>
        </div>
      </Modal>
    </PageWrapper>
  );
}
