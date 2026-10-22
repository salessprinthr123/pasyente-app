import { useState, useMemo } from 'react';
import { medicalRecords, currentPatient, doctors } from '@/data';
import { Card, CardHeader, Badge, SectionHeader, Button, EmptyState, Select } from '@/components/ui';
import { PageWrapper } from '@/components/Layout';
import { FileText, Pill, Stethoscope, Scan, Microscope, HeartPulse, Download, Share2, Filter } from 'lucide-react';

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

export function PatientRecords() {
  const [typeFilter, setTypeFilter] = useState('all');

  const myRecords = useMemo(() => {
    return medicalRecords.filter((r) => r.patientId === currentPatient.id);
  }, []);

  const filtered = useMemo(() => {
    if (typeFilter === 'all') return myRecords;
    return myRecords.filter((r) => r.type === typeFilter);
  }, [myRecords, typeFilter]);

  const recordTypes = [...new Set(myRecords.map((r) => r.type))];

  return (
    <PageWrapper>
      <SectionHeader
        title="My Medical Records"
        subtitle="View your consultations, diagnoses, prescriptions, and test results"
        action={<Button variant="outline"><Download className="w-4 h-4" /> Download All</Button>}
      />

      {/* Summary stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3 mb-6">
        {recordTypes.map((type) => {
          const Icon = recordIcons[type] || FileText;
          const count = myRecords.filter((r) => r.type === type).length;
          return (
            <Card key={type} className="p-4 text-center hover:shadow-md transition-shadow cursor-pointer" >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center mx-auto mb-2 ${recordColors[type] || 'bg-neutral-100 text-neutral-600'}`}>
                <Icon className="w-5 h-5" />
              </div>
              <p className="text-lg font-bold text-neutral-900">{count}</p>
              <p className="text-[10px] text-neutral-400">{type}</p>
            </Card>
          );
        })}
      </div>

      {/* Filter */}
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-neutral-400" />
          <span className="text-sm text-neutral-500">Filter by type:</span>
        </div>
        <div className="w-48">
          <Select value={typeFilter} onChange={setTypeFilter} options={[
            { value: 'all', label: 'All Records' },
            ...recordTypes.map((t) => ({ value: t, label: t })),
          ]} />
        </div>
      </div>

      {/* Records timeline */}
      <Card>
        <CardHeader title="Medical History" subtitle={`${filtered.length} records`} />
        <div className="p-6">
          {filtered.length === 0 ? (
            <EmptyState icon={<FileText className="w-6 h-6" />} title="No records found" description="No medical records match the current filter" />
          ) : (
            <div className="relative">
              <div className="absolute left-5 top-2 bottom-2 w-px bg-neutral-200" />
              <div className="space-y-5">
                {filtered.map((record) => {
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
                        <div className="flex gap-2 mt-3 opacity-0 group-hover:opacity-100 transition-opacity">
                          <Button variant="ghost" size="sm"><Download className="w-3 h-3" /> Download</Button>
                          <Button variant="ghost" size="sm"><Share2 className="w-3 h-3" /> Share</Button>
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
    </PageWrapper>
  );
}
