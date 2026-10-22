import { useState } from 'react';
import { doctors, rates, appointments } from '@/data';
import { Card, CardHeader, Avatar, Badge, StarRating, SectionHeader, Button, Select, Input, Modal, EmptyState } from '@/components/ui';
import { PageWrapper } from '@/components/Layout';
import { CalendarPlus, Stethoscope, Tag, Clock, CheckCircle2, CalendarDays, ChevronRight, Search } from 'lucide-react';

const timeSlots = ['08:00', '09:00', '10:00', '11:00', '13:00', '14:00', '15:00', '16:00'];

export function PatientAppointments() {
  const [search, setSearch] = useState('');
  const [specialtyFilter, setSpecialtyFilter] = useState('all');
  const [selectedDoctor, setSelectedDoctor] = useState<typeof doctors[0] | null>(null);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [bookingForm, setBookingForm] = useState({ date: '', time: '', type: 'Consultation', reason: '' });
  const [confirmedBooking, setConfirmedBooking] = useState(false);

  const specialties = [...new Set(doctors.map((d) => d.specialty))];
  const myAppts = appointments.filter((a) => a.patientId === 'p1');

  const filteredDoctors = doctors.filter((d) => {
    if (specialtyFilter !== 'all' && d.specialty !== specialtyFilter) return false;
    if (search && !d.name.toLowerCase().includes(search.toLowerCase()) && !d.specialty.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const doctorRates = selectedDoctor ? rates.filter((r) => r.doctorName === selectedDoctor.name) : [];

  const handleBook = () => {
    setConfirmedBooking(true);
    setTimeout(() => {
      setConfirmedBooking(false);
      setShowBookingModal(false);
      setBookingForm({ date: '', time: '', type: 'Consultation', reason: '' });
    }, 2000);
  };

  return (
    <PageWrapper>
      <SectionHeader title="Book an Appointment" subtitle="Browse doctors, check fees, and schedule your visit" />

      {/* My upcoming appointments */}
      <Card className="mb-6">
        <CardHeader title="My Appointments" subtitle="Your scheduled visits" />
        <div className="divide-y divide-neutral-50">
          {myAppts.filter((a) => a.status === 'Scheduled' || a.status === 'Confirmed').map((apt) => (
            <div key={apt.id} className="flex items-center gap-4 p-4 hover:bg-neutral-50 transition-colors">
              <div className="flex flex-col items-center justify-center w-14 h-14 rounded-xl bg-secondary-50 flex-shrink-0">
                <span className="text-xs text-secondary-500">{new Date(apt.date).toLocaleDateString('en', { month: 'short' })}</span>
                <span className="text-lg font-bold text-secondary-700">{new Date(apt.date).getDate()}</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-neutral-900">{apt.doctorName}</p>
                <p className="text-sm text-neutral-500">{apt.reason}</p>
                <div className="flex items-center gap-3 mt-1 text-xs text-neutral-400">
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {apt.time}</span>
                  <Badge variant="neutral" size="xs">{apt.type}</Badge>
                </div>
              </div>
              <Badge variant={apt.status === 'Confirmed' ? 'success' : 'info'} size="sm">{apt.status}</Badge>
            </div>
          ))}
          {myAppts.filter((a) => a.status === 'Scheduled' || a.status === 'Confirmed').length === 0 && (
            <EmptyState icon={<CalendarDays className="w-6 h-6" />} title="No upcoming appointments" description="Book one below to get started" />
          )}
        </div>
      </Card>

      {/* Search & filter */}
      <div className="flex flex-col sm:flex-row gap-3 mb-5">
        <div className="flex-1 flex items-center gap-2 px-3.5 py-2.5 rounded-lg bg-white border border-neutral-200">
          <Search className="w-4 h-4 text-neutral-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by doctor name or specialty..."
            className="bg-transparent text-sm flex-1 outline-none placeholder:text-neutral-400"
          />
        </div>
        <div className="sm:w-56">
          <Select
            value={specialtyFilter}
            onChange={setSpecialtyFilter}
            options={[
              { value: 'all', label: 'All Specialties' },
              ...specialties.map((s) => ({ value: s, label: s })),
            ]}
          />
        </div>
      </div>

      {/* Doctor cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredDoctors.map((doc) => {
          const docRates = rates.filter((r) => r.doctorName === doc.name);
          return (
            <Card key={doc.id} className="p-5 hover:shadow-md transition-shadow">
              <div className="flex items-start gap-4 mb-4">
                <Avatar src={doc.avatar} alt={doc.name} size="lg" />
                <div className="flex-1">
                  <p className="font-semibold text-neutral-900">{doc.name}</p>
                  <p className="text-sm text-secondary-600">{doc.specialty}</p>
                  <div className="flex items-center gap-2 mt-1.5">
                    <StarRating rating={doc.rating} />
                    <span className="text-xs text-neutral-400">{doc.rating} ({doc.reviewCount})</span>
                  </div>
                </div>
              </div>

              <div className="space-y-1.5 mb-4">
                {docRates.slice(0, 3).map((r) => (
                  <div key={r.id} className="flex items-center justify-between text-sm">
                    <span className="text-neutral-600 truncate flex-1">{r.service}</span>
                    <span className="font-medium text-neutral-800 ml-2">${r.total}</span>
                  </div>
                ))}
                {docRates.length === 0 && (
                  <p className="text-xs text-neutral-400">No fees listed</p>
                )}
              </div>

              <Button className="w-full" onClick={() => { setSelectedDoctor(doc); setShowBookingModal(true); }}>
                <CalendarPlus className="w-4 h-4" /> Book Appointment
              </Button>
            </Card>
          );
        })}
      </div>

      {/* Booking Modal */}
      <Modal open={showBookingModal} onClose={() => setShowBookingModal(false)} title="Book Appointment" size="lg">
        {selectedDoctor && (
          <div className="space-y-5">
            {confirmedBooking ? (
              <div className="flex flex-col items-center justify-center py-10 text-center">
                <div className="w-16 h-16 rounded-full bg-success-100 flex items-center justify-center mb-4">
                  <CheckCircle2 className="w-8 h-8 text-success-600" />
                </div>
                <p className="text-lg font-semibold text-neutral-900">Appointment Requested!</p>
                <p className="text-sm text-neutral-500 mt-1">We'll confirm your appointment with {selectedDoctor.name} shortly.</p>
              </div>
            ) : (
              <>
                {/* Doctor info */}
                <div className="flex items-center gap-4 p-4 rounded-xl bg-neutral-50">
                  <Avatar src={selectedDoctor.avatar} alt={selectedDoctor.name} size="lg" />
                  <div>
                    <p className="font-semibold text-neutral-900">{selectedDoctor.name}</p>
                    <p className="text-sm text-secondary-600">{selectedDoctor.specialty}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <StarRating rating={selectedDoctor.rating} />
                      <span className="text-xs text-neutral-400">{selectedDoctor.rating} ({selectedDoctor.reviewCount} reviews)</span>
                    </div>
                  </div>
                </div>

                {/* Fee info */}
                {doctorRates.length > 0 && (
                  <div>
                    <p className="text-sm font-medium text-neutral-700 mb-2">Consultation Fees</p>
                    <div className="space-y-1.5">
                      {doctorRates.map((r) => (
                        <div key={r.id} className="flex items-center justify-between p-3 rounded-lg border border-neutral-200">
                          <div className="flex items-center gap-2">
                            <Tag className="w-4 h-4 text-neutral-400" />
                            <span className="text-sm text-neutral-700">{r.service}</span>
                          </div>
                          <span className="text-sm font-bold text-neutral-900">${r.total}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Booking form */}
                <div className="grid grid-cols-2 gap-4">
                  <Input label="Preferred Date" type="date" value={bookingForm.date} onChange={(v) => setBookingForm({ ...bookingForm, date: v })} />
                  <Select label="Type" value={bookingForm.type} onChange={(v) => setBookingForm({ ...bookingForm, type: v })} options={[
                    { value: 'Consultation', label: 'Consultation' },
                    { value: 'Follow-up', label: 'Follow-up' },
                    { value: 'Procedure', label: 'Procedure' },
                    { value: 'Check-up', label: 'Check-up' },
                  ]} />
                </div>

                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-1.5">Preferred Time</label>
                  <div className="grid grid-cols-4 gap-2">
                    {timeSlots.map((slot) => (
                      <button
                        key={slot}
                        onClick={() => setBookingForm({ ...bookingForm, time: slot })}
                        className={`px-3 py-2 text-sm rounded-lg border transition-all ${
                          bookingForm.time === slot
                            ? 'border-secondary-400 bg-secondary-50 text-secondary-700 font-medium'
                            : 'border-neutral-200 text-neutral-600 hover:bg-neutral-50'
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>

                <Input label="Reason for Visit" placeholder="Briefly describe your symptoms or reason" value={bookingForm.reason} onChange={(v) => setBookingForm({ ...bookingForm, reason: v })} />

                <div className="flex gap-3 pt-2">
                  <Button variant="outline" onClick={() => setShowBookingModal(false)} className="flex-1">Cancel</Button>
                  <Button onClick={handleBook} className="flex-1" disabled={!bookingForm.date || !bookingForm.time}>
                    <CalendarPlus className="w-4 h-4" /> Request Appointment
                  </Button>
                </div>
              </>
            )}
          </div>
        )}
      </Modal>
    </PageWrapper>
  );
}
