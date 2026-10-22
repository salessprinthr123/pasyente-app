import { useState, useMemo } from 'react';
import { followUps } from '@/data';
import { Card, CardHeader, Avatar, Badge, StatusBadge, SectionHeader, Button, Select, StatCard, EmptyState } from '@/components/ui';
import { PageWrapper } from '@/components/Layout';
import { Repeat, AlertCircle, Clock, CheckCircle2, Calendar, Plus, Phone, CalendarPlus } from 'lucide-react';

export function FollowUpsPage() {
  const [filter, setFilter] = useState('all');

  const filtered = useMemo(() => {
    if (filter === 'all') return followUps;
    return followUps.filter((f) => f.status === filter);
  }, [filter]);

  const pending = followUps.filter((f) => f.status === 'Pending').length;
  const overdue = followUps.filter((f) => f.status === 'Overdue').length;
  const scheduled = followUps.filter((f) => f.status === 'Scheduled').length;
  const completed = followUps.filter((f) => f.status === 'Completed').length;

  const priorityColors: Record<string, 'error' | 'warning' | 'success'> = {
    High: 'error',
    Medium: 'warning',
    Low: 'success',
  };

  return (
    <PageWrapper>
      <SectionHeader
        title="Follow-up Management"
        subtitle="Track patients needing follow-up consultations and check-ups"
        action={<Button><Plus className="w-4 h-4" /> Add Follow-up</Button>}
      />

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Pending" value={String(pending)} icon={<Clock className="w-5 h-5" />} color="warning" />
        <StatCard label="Overdue" value={String(overdue)} icon={<AlertCircle className="w-5 h-5" />} trend="Needs attention" trendUp={false} color="error" />
        <StatCard label="Scheduled" value={String(scheduled)} icon={<Calendar className="w-5 h-5" />} color="secondary" />
        <StatCard label="Completed" value={String(completed)} icon={<CheckCircle2 className="w-5 h-5" />} color="success" />
      </div>

      {/* Filter */}
      <div className="flex items-center justify-between mb-5">
        <Select
          value={filter}
          onChange={setFilter}
          options={[
            { value: 'all', label: 'All Follow-ups' },
            { value: 'Pending', label: 'Pending' },
            { value: 'Scheduled', label: 'Scheduled' },
            { value: 'Completed', label: 'Completed' },
            { value: 'Overdue', label: 'Overdue' },
          ]}
        />
      </div>

      {/* Follow-up cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((f) => (
          <Card key={f.id} className="p-5 hover:shadow-md transition-shadow group">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <Avatar src={f.patientAvatar} alt={f.patientName} size="md" />
                <div>
                  <p className="font-semibold text-neutral-900">{f.patientName}</p>
                  <p className="text-xs text-neutral-400">{f.doctorName}</p>
                </div>
              </div>
              <div className="flex flex-col items-end gap-1.5">
                <StatusBadge status={f.status} />
                <Badge variant={priorityColors[f.priority]} size="xs">{f.priority} Priority</Badge>
              </div>
            </div>

            <div className="bg-neutral-50 rounded-xl p-3 mb-3">
              <p className="text-sm text-neutral-700">{f.reason}</p>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-4">
              <div>
                <p className="text-[10px] text-neutral-400 uppercase font-medium">Last Visit</p>
                <p className="text-sm font-medium text-neutral-700 mt-0.5">{f.lastVisit}</p>
              </div>
              <div>
                <p className="text-[10px] text-neutral-400 uppercase font-medium">Next Due</p>
                <p className={`text-sm font-medium mt-0.5 ${f.status === 'Overdue' ? 'text-error-600' : 'text-neutral-700'}`}>{f.nextDate}</p>
              </div>
            </div>

            <div className="flex gap-2">
              {f.status !== 'Completed' && (
                <>
                  <Button variant="outline" size="sm" className="flex-1">
                    <CalendarPlus className="w-3.5 h-3.5" /> Schedule
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Phone className="w-3.5 h-3.5" />
                  </Button>
                </>
              )}
              {f.status === 'Completed' && (
                <Button variant="ghost" size="sm" className="flex-1">View Details</Button>
              )}
            </div>
          </Card>
        ))}
      </div>

      {filtered.length === 0 && (
        <Card>
          <EmptyState icon={<Repeat className="w-6 h-6" />} title="No follow-ups found" description="No follow-ups match the current filter" />
        </Card>
      )}
    </PageWrapper>
  );
}
