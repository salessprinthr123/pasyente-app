import { useState, useMemo } from 'react';
import { patients, medicalRecords } from '@/data';
import { Card, CardHeader, Avatar, Badge, SectionHeader, Button, Input, Modal, EmptyState } from '@/components/ui';
import { PageWrapper } from '@/components/Layout';
import { Search, Plus, FileText, Pill, Stethoscope, Scan, Microscope, HeartPulse, Phone, Mail, Droplet, Calendar, X } from 'lucide-react';

const recordIcons: Record<string, typeof FileText> = {
  Consultation: Stethoscope,
  Diagnosis: HeartPulse,
  Prescription: Pill,
  Procedure: FileText,
  'Lab Result': Microscope,
  'X-Ray': Scan,
};

const recordColors: Record<string, string> = {
  Consultation: 'bg-secondary-50 text-secondary-600',
  Diagnosis: 'bg-error-50 text-error-600',
  Prescription: 'bg-primary-50 text-primary-600',
  Procedure: 'bg-accent-50 text-accent-600',
  'Lab Result': 'bg-warning-50 text-warning-600',
  'X-Ray': 'bg-neutral-100 text-neutral-600',
};

export function PatientsPage() {
  const [search, setSearch] = useState('');
  const [selectedPatientId, setSelectedPatientId] = useState<string | null>(patients[0].id);
  const [showRecordModal, setShowRecordModal] = useState(false);

  const filteredPatients = useMemo(() => {
    if (!search) return patients;
    return patients.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()));
  }, [search]);

  const selectedPatient = patients.find((p) => p.id === selectedPatientId);
  const patientRecords = medicalRecords.filter((r) => r.patientId === selectedPatientId);

  return (
    <PageWrapper>
      <SectionHeader
        title="Patient Records"
        subtitle="Digital records for consultations, diagnoses, prescriptions, and procedures"
        action={<Button><Plus className="w-4 h-4" /> Add Record</Button>}
      />

      <div className="grid grid-cols-1 lg:grid-cols-[340px_1fr] gap-6">
        {/* Patient list */}
        <Card className="h-fit">
          <div className="p-4 border-b border-neutral-100">
            <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-neutral-100">
              <Search className="w-4 h-4 text-neutral-400" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search patients..."
                className="bg-transparent text-sm flex-1 outline-none placeholder:text-neutral-400"
              />
            </div>
          </div>
          <div className="max-h-[600px] overflow-y-auto scrollbar-thin">
            {filteredPatients.map((p) => (
              <button
                key={p.id}
                onClick={() => setSelectedPatientId(p.id)}
                className={`w-full flex items-center gap-3 p-3.5 text-left transition-colors border-b border-neutral-50 ${
                  selectedPatientId === p.id ? 'bg-primary-50/60' : 'hover:bg-neutral-50'
                }`}
              >
                <Avatar src={p.avatar} alt={p.name} size="md" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-neutral-800 truncate">{p.name}</p>
                  <p className="text-xs text-neutral-400">{p.age}y · {p.gender} · {p.bloodType}</p>
                </div>
                <span className={`w-2 h-2 rounded-full ${p.status === 'Active' ? 'bg-success-500' : 'bg-neutral-300'}`} />
              </button>
            ))}
            {filteredPatients.length === 0 && (
              <EmptyState icon={<Search className="w-6 h-6" />} title="No patients found" />
            )}
          </div>
        </Card>

        {/* Patient detail */}
        {selectedPatient && (
          <div className="space-y-6">
            {/* Patient header */}
            <Card>
              <div className="p-6">
                <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                  <Avatar src={selectedPatient.avatar} alt={selectedPatient.name} size="lg" />
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h2 className="text-xl font-bold text-neutral-900">{selectedPatient.name}</h2>
                      <Badge variant={selectedPatient.status === 'Active' ? 'success' : 'neutral'} size="xs">{selectedPatient.status}</Badge>
                    </div>
                    <p className="text-sm text-neutral-500 mt-1">{selectedPatient.age} years · {selectedPatient.gender} · Blood {selectedPatient.bloodType}</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6 pt-5 border-t border-neutral-100">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-secondary-50 flex items-center justify-center"><Phone className="w-4 h-4 text-secondary-600" /></div>
                    <div><p className="text-[10px] text-neutral-400">Phone</p><p className="text-xs font-medium text-neutral-700">{selectedPatient.phone}</p></div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-primary-50 flex items-center justify-center"><Mail className="w-4 h-4 text-primary-600" /></div>
                    <div className="min-w-0"><p className="text-[10px] text-neutral-400">Email</p><p className="text-xs font-medium text-neutral-700 truncate">{selectedPatient.email}</p></div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-error-50 flex items-center justify-center"><Droplet className="w-4 h-4 text-error-600" /></div>
                    <div><p className="text-[10px] text-neutral-400">Blood Type</p><p className="text-xs font-medium text-neutral-700">{selectedPatient.bloodType}</p></div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-accent-50 flex items-center justify-center"><Calendar className="w-4 h-4 text-accent-600" /></div>
                    <div><p className="text-[10px] text-neutral-400">Last Visit</p><p className="text-xs font-medium text-neutral-700">{selectedPatient.lastVisit}</p></div>
                  </div>
                </div>
              </div>
            </Card>

            {/* Medical history timeline */}
            <Card>
              <CardHeader
                title="Medical History"
                subtitle={`${patientRecords.length} records`}
                action={<Button variant="outline" size="sm" onClick={() => setShowRecordModal(true)}><Plus className="w-3.5 h-3.5" /> Add Entry</Button>}
              />
              <div className="p-6">
                {patientRecords.length === 0 ? (
                  <EmptyState icon={<FileText className="w-6 h-6" />} title="No records yet" description="Add a consultation, diagnosis, or prescription to get started" />
                ) : (
                  <div className="relative">
                    {/* Timeline line */}
                    <div className="absolute left-5 top-2 bottom-2 w-px bg-neutral-200" />
                    <div className="space-y-5">
                      {patientRecords.map((record) => {
                        const Icon = recordIcons[record.type] || FileText;
                        const color = recordColors[record.type] || 'bg-neutral-100 text-neutral-600';
                        return (
                          <div key={record.id} className="relative flex gap-4 group">
                            <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ring-4 ring-white ${color}`}>
                              <Icon className="w-5 h-5" />
                            </div>
                            <div className="flex-1 pb-2">
                              <div className="flex items-center gap-2 mb-1">
                                <p className="text-sm font-semibold text-neutral-900">{record.title}</p>
                                <Badge variant="neutral" size="xs">{record.type}</Badge>
                              </div>
                              <p className="text-sm text-neutral-600">{record.description}</p>
                              <div className="flex items-center gap-3 mt-2 text-xs text-neutral-400">
                                <span>{record.date}</span>
                                <span>·</span>
                                <span>{record.doctorName}</span>
                                {record.attachments && (
                                  <>
                                    <span>·</span>
                                    <span className="flex items-center gap-1 text-primary-600"><FileText className="w-3 h-3" /> {record.attachments.length} attachment(s)</span>
                                  </>
                                )}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            </Card>
          </div>
        )}
      </div>

      {/* Add Record Modal */}
      <Modal open={showRecordModal} onClose={() => setShowRecordModal(false)} title="Add Medical Record">
        <div className="space-y-4">
          <Input label="Title" placeholder="e.g. Cardiac Consultation" />
          <div className="grid grid-cols-2 gap-4">
            <Input label="Date" type="date" />
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1.5">Type</label>
              <select className="w-full px-3.5 py-2.5 rounded-lg border border-neutral-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-400">
                <option>Consultation</option><option>Diagnosis</option><option>Prescription</option><option>Procedure</option><option>Lab Result</option><option>X-Ray</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-1.5">Description</label>
            <textarea
              rows={3}
              placeholder="Enter clinical notes, findings, or details..."
              className="w-full px-3.5 py-2.5 rounded-lg border border-neutral-300 text-sm placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-400 transition-all resize-none"
            />
          </div>
          <div className="flex gap-3 pt-2">
            <Button variant="outline" onClick={() => setShowRecordModal(false)} className="flex-1">Cancel</Button>
            <Button onClick={() => setShowRecordModal(false)} className="flex-1">Save Record</Button>
          </div>
        </div>
      </Modal>
    </PageWrapper>
  );
}
