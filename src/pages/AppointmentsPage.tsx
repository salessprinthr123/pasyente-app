import { useState, useMemo } from 'react';
import { appointments } from '@/data';
import { Card, CardHeader, Avatar, Badge, StatusBadge, Button, SectionHeader, Select, Modal, Input } from '@/components/ui';
import { PageWrapper } from '@/components/Layout';
import { CalendarDays, Clock, Plus, Filter, ChevronLeft, ChevronRight, CalendarCheck2, X, CheckCircle2, CalendarX } from 'lucide-react';

const hours = ['08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00'];
const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export function AppointmentsPage() {
  const [view, setView] = useState<'calendar' | 'list'>('calendar');
  const [weekOffset, setWeekOffset] = useState(0);
  const [statusFilter, setStatusFilter] = useState('all');
  const [showModal, setShowModal] = useState(false);
  const [selectedAppt, setSelectedAppt] = useState<typeof appointments[0] | null>(null);

  const today = new Date('2026-09-03');
  const weekStart = new Date(today);
  weekStart.setDate(today.getDate() + weekOffset * 7 - today.getDay());

  const weekDates = useMemo(() => {
    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date(weekStart);
      d.setDate(weekStart.getDate() + i);
      return d.toISOString().slice(0, 10);
    });
  }, [weekStart]);

  const filteredAppts = useMemo(() => {
    if (statusFilter === 'all') return appointments;
    return appointments.filter((a) => a.status === statusFilter);
  }, [statusFilter]);

  const getApptForSlot = (date: string, hour: string) => {
    return filteredAppts.find((a) => a.date === date && a.time.startsWith(hour.slice(0, 2)));
  };

  const typeColors: Record<string, string> = {
    Consultation: 'bg-secondary-50 border-secondary-200 text-secondary-700',
    'Follow-up': 'bg-primary-50 border-primary-200 text-primary-700',
    Procedure: 'bg-accent-50 border-accent-200 text-accent-700',
    'Check-up': 'bg-warning-50 border-warning-200 text-warning-700',
  };

  return (
    <PageWrapper>
      <SectionHeader
        title="Appointments"
        subtitle="Manage your schedule, bookings, and availability"
        action={
          <Button onClick={() => setShowModal(true)}>
            <Plus className="w-4 h-4" /> New Appointment
          </Button>
        }
      />

      {/* View toggle + filters */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
        <div className="flex items-center gap-2 p-1 bg-neutral-100 rounded-lg">
          <button
            onClick={() => setView('calendar')}
            className={`px-3 py-1.5 text-sm font-medium rounded-md transition-all ${view === 'calendar' ? 'bg-white text-neutral-900 shadow-sm' : 'text-neutral-500'}`}
          >
            Calendar
          </button>
          <button
            onClick={() => setView('list')}
            className={`px-3 py-1.5 text-sm font-medium rounded-md transition-all ${view === 'list' ? 'bg-white text-neutral-900 shadow-sm' : 'text-neutral-500'}`}
          >
            List
          </button>
        </div>

        <div className="flex items-center gap-2">
          <Select
            value={statusFilter}
            onChange={setStatusFilter}
            options={[
              { value: 'all', label: 'All Status' },
              { value: 'Confirmed', label: 'Confirmed' },
              { value: 'Scheduled', label: 'Scheduled' },
              { value: 'Completed', label: 'Completed' },
              { value: 'Cancelled', label: 'Cancelled' },
            ]}
          />
        </div>
      </div>

      {view === 'calendar' ? (
        <Card>
          {/* Week navigation */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-100">
            <div className="flex items-center gap-3">
              <button onClick={() => setWeekOffset((w) => w - 1)} className="w-8 h-8 rounded-lg border border-neutral-200 flex items-center justify-center text-neutral-500 hover:bg-neutral-50 transition-colors">
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="text-sm font-semibold text-neutral-800">
                {weekDates[0]} — {weekDates[6]}
              </span>
              <button onClick={() => setWeekOffset((w) => w + 1)} className="w-8 h-8 rounded-lg border border-neutral-200 flex items-center justify-center text-neutral-500 hover:bg-neutral-50 transition-colors">
                <ChevronRight className="w-4 h-4" />
              </button>
              {weekOffset !== 0 && (
                <button onClick={() => setWeekOffset(0)} className="text-xs text-primary-600 font-medium hover:underline ml-2">Today</button>
              )}
            </div>
            <div className="hidden sm:flex items-center gap-3 text-xs">
              {Object.entries(typeColors).map(([type, cls]) => (
                <div key={type} className="flex items-center gap-1.5">
                  <span className={`w-2.5 h-2.5 rounded ${cls.split(' ')[0]}`} />
                  <span className="text-neutral-500">{type}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Calendar grid */}
          <div className="overflow-x-auto scrollbar-thin">
            <div className="min-w-[700px]">
              {/* Header row */}
              <div className="grid grid-cols-[60px_repeat(7,1fr)] border-b border-neutral-100">
                <div className="px-2 py-2 text-[10px] font-medium text-neutral-400 text-right">PST</div>
                {weekDates.map((date, i) => {
                  const d = new Date(date);
                  const isToday = date === '2026-09-03';
                  return (
                    <div key={date} className={`px-2 py-2 text-center border-l border-neutral-50 ${isToday ? 'bg-primary-50/50' : ''}`}>
                      <p className="text-[10px] font-medium text-neutral-400 uppercase">{weekDays[i]}</p>
                      <p className={`text-sm font-bold mt-0.5 ${isToday ? 'text-primary-600' : 'text-neutral-700'}`}>{d.getDate()}</p>
                    </div>
                  );
                })}
              </div>
              {/* Time slots */}
              {hours.map((hour) => (
                <div key={hour} className="grid grid-cols-[60px_repeat(7,1fr)] border-b border-neutral-50">
                  <div className="px-2 py-3 text-xs text-neutral-400 text-right font-medium">{hour}</div>
                  {weekDates.map((date) => {
                    const apt = getApptForSlot(date, hour);
                    const isToday = date === '2026-09-03';
                    return (
                      <div
                        key={date + hour}
                        className={`min-h-[64px] border-l border-neutral-50 p-1 ${isToday ? 'bg-primary-50/30' : ''} hover:bg-neutral-50/50 transition-colors`}
                      >
                        {apt && (
                          <button
                            onClick={() => setSelectedAppt(apt)}
                            className={`w-full h-full text-left p-2 rounded-lg border text-xs cursor-pointer hover:shadow-sm transition-all ${typeColors[apt.type] || 'bg-neutral-50 border-neutral-200'}`}
                          >
                            <p className="font-semibold truncate">{apt.patientName}</p>
                            <p className="text-[10px] opacity-75 truncate">{apt.time} · {apt.duration}min</p>
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </Card>
      ) : (
        <div className="space-y-4">
          {filteredAppts.map((apt) => (
            <Card key={apt.id} className="p-4 hover:shadow-md transition-shadow">
              <div className="flex items-center gap-4">
                <div className="flex flex-col items-center justify-center w-16 h-16 rounded-xl bg-neutral-50 flex-shrink-0">
                  <span className="text-xs text-neutral-400">{new Date(apt.date).toLocaleDateString('en', { month: 'short' })}</span>
                  <span className="text-xl font-bold text-neutral-800">{new Date(apt.date).getDate()}</span>
                </div>
                <Avatar src={apt.patientAvatar} alt={apt.patientName} size="md" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="font-medium text-neutral-900 truncate">{apt.patientName}</p>
                    <Badge variant="neutral" size="xs">{apt.type}</Badge>
                  </div>
                  <p className="text-sm text-neutral-500 mt-0.5 truncate">{apt.reason}</p>
                  <div className="flex items-center gap-3 mt-2 text-xs text-neutral-400">
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {apt.time} ({apt.duration}min)</span>
                    <span className="flex items-center gap-1"><CalendarDays className="w-3 h-3" /> {apt.date}</span>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <StatusBadge status={apt.status} />
                  <Button variant="ghost" size="sm" onClick={() => setSelectedAppt(apt)}>Details</Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Stats footer */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
        {[
          { icon: CalendarCheck2, label: 'Confirmed', value: appointments.filter(a => a.status === 'Confirmed').length, color: 'text-success-600 bg-success-50' },
          { icon: CalendarDays, label: 'Scheduled', value: appointments.filter(a => a.status === 'Scheduled').length, color: 'text-secondary-600 bg-secondary-50' },
          { icon: CheckCircle2, label: 'Completed', value: appointments.filter(a => a.status === 'Completed').length, color: 'text-primary-600 bg-primary-50' },
          { icon: CalendarX, label: 'Cancelled', value: appointments.filter(a => a.status === 'Cancelled').length, color: 'text-error-600 bg-error-50' },
        ].map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.label} className="p-4 flex items-center gap-3">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${stat.color}`}>
                <Icon className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xl font-bold text-neutral-900">{stat.value}</p>
                <p className="text-xs text-neutral-500">{stat.label}</p>
              </div>
            </Card>
          );
        })}
      </div>

      {/* New Appointment Modal */}
      <Modal open={showModal} onClose={() => setShowModal(false)} title="New Appointment">
        <div className="space-y-4">
          <Input label="Patient Name" placeholder="Search or enter patient name" />
          <div className="grid grid-cols-2 gap-4">
            <Input label="Date" type="date" />
            <Input label="Time" type="time" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Select label="Type" options={[
              { value: 'consultation', label: 'Consultation' },
              { value: 'followup', label: 'Follow-up' },
              { value: 'procedure', label: 'Procedure' },
              { value: 'checkup', label: 'Check-up' },
            ]} />
            <Input label="Duration (min)" placeholder="30" type="number" />
          </div>
          <Input label="Reason / Notes" placeholder="Reason for visit" />
          <div className="flex gap-3 pt-2">
            <Button variant="outline" onClick={() => setShowModal(false)} className="flex-1">Cancel</Button>
            <Button onClick={() => setShowModal(false)} className="flex-1">Create Appointment</Button>
          </div>
        </div>
      </Modal>

      {/* Appointment Details Modal */}
      <Modal open={!!selectedAppt} onClose={() => setSelectedAppt(null)} title="Appointment Details">
        {selectedAppt && (
          <div className="space-y-5">
            <div className="flex items-center gap-4">
              <Avatar src={selectedAppt.patientAvatar} alt={selectedAppt.patientName} size="lg" />
              <div>
                <p className="text-lg font-semibold text-neutral-900">{selectedAppt.patientName}</p>
                <div className="flex items-center gap-2 mt-1">
                  <Badge variant="neutral" size="xs">{selectedAppt.type}</Badge>
                  <StatusBadge status={selectedAppt.status} />
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 p-4 bg-neutral-50 rounded-xl">
              <div>
                <p className="text-xs text-neutral-400 mb-1">Date</p>
                <p className="text-sm font-medium text-neutral-800">{selectedAppt.date}</p>
              </div>
              <div>
                <p className="text-xs text-neutral-400 mb-1">Time</p>
                <p className="text-sm font-medium text-neutral-800">{selectedAppt.time} ({selectedAppt.duration} min)</p>
              </div>
              <div>
                <p className="text-xs text-neutral-400 mb-1">Doctor</p>
                <p className="text-sm font-medium text-neutral-800">{selectedAppt.doctorName}</p>
              </div>
              <div>
                <p className="text-xs text-neutral-400 mb-1">Duration</p>
                <p className="text-sm font-medium text-neutral-800">{selectedAppt.duration} minutes</p>
              </div>
            </div>
            <div>
              <p className="text-xs text-neutral-400 mb-1">Reason for Visit</p>
              <p className="text-sm text-neutral-700">{selectedAppt.reason}</p>
            </div>
            <div className="flex gap-3 pt-2">
              {selectedAppt.status !== 'Completed' && selectedAppt.status !== 'Cancelled' && (
                <>
                  <Button variant="outline" className="flex-1" onClick={() => setSelectedAppt(null)}>
                    <X className="w-4 h-4" /> Cancel Appt
                  </Button>
                  <Button className="flex-1" onClick={() => setSelectedAppt(null)}>
                    <CheckCircle2 className="w-4 h-4" /> Mark Complete
                  </Button>
                </>
              )}
              {(selectedAppt.status === 'Completed' || selectedAppt.status === 'Cancelled') && (
                <Button variant="outline" className="flex-1" onClick={() => setSelectedAppt(null)}>Close</Button>
              )}
            </div>
          </div>
        )}
      </Modal>
    </PageWrapper>
  );
}
