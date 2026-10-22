import { appointments, medicalRecords, paymentPlans, doctors, currentPatient } from '@/data';
import { Card, CardHeader, Avatar, Badge, StatusBadge, StatCard, Button, ProgressBar, StarRating } from '@/components/ui';
import { PageWrapper } from '@/components/Layout';
import { CalendarDays, FileText, CreditCard, HeartPulse, CalendarPlus, Clock, Activity, TrendingUp, Stethoscope, ChevronRight } from 'lucide-react';

export function PatientDashboard() {
  const myAppts = appointments.filter((a) => a.patientId === currentPatient.id);
  const myRecords = medicalRecords.filter((r) => r.patientId === currentPatient.id);
  const myPlans = paymentPlans.filter((p) => p.patientId === currentPatient.id);
  const upcoming = myAppts.filter((a) => a.status === 'Scheduled' || a.status === 'Confirmed');
  const totalOutstanding = myPlans.reduce((s, p) => s + (p.totalAmount - p.paidAmount), 0);

  return (
    <PageWrapper>
      {/* Welcome */}
      <div className="bg-gradient-to-r from-secondary-600 to-secondary-700 rounded-2xl p-6 lg:p-7 text-white mb-6 relative overflow-hidden">
        <div className="absolute right-0 top-0 w-48 h-48 bg-white/10 rounded-full -mr-16 -mt-16" />
        <div className="relative">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs font-medium bg-white/20 px-2.5 py-1 rounded-full">Patient Portal</span>
          </div>
          <h1 className="text-2xl font-bold">Welcome back, {currentPatient.name}</h1>
          <p className="text-white/80 text-sm mt-1">You have {upcoming.length} upcoming appointments and {myRecords.length} medical records.</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Upcoming Visits" value={String(upcoming.length)} icon={<CalendarDays className="w-5 h-5" />} color="secondary" />
        <StatCard label="Medical Records" value={String(myRecords.length)} icon={<FileText className="w-5 h-5" />} color="primary" />
        <StatCard label="Outstanding" value={`$${totalOutstanding.toLocaleString()}`} icon={<CreditCard className="w-5 h-5" />} color="warning" />
        <StatCard label="Active Plans" value={String(myPlans.filter((p) => p.status === 'Active').length)} icon={<TrendingUp className="w-5 h-5" />} color="success" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Upcoming appointments */}
        <Card className="lg:col-span-2">
          <CardHeader title="Upcoming Appointments" action={<Button variant="ghost" size="sm">View All <ChevronRight className="w-4 h-4" /></Button>} />
          <div className="p-4 space-y-2">
            {upcoming.length === 0 ? (
              <div className="text-center py-8 text-sm text-neutral-400">No upcoming appointments</div>
            ) : (
              upcoming.map((apt) => (
                <div key={apt.id} className="flex items-center gap-4 p-3.5 rounded-xl hover:bg-neutral-50 transition-colors">
                  <div className="text-center flex-shrink-0 w-14">
                    <p className="text-sm font-bold text-neutral-900">{apt.time}</p>
                    <p className="text-[10px] text-neutral-400">{apt.duration}min</p>
                  </div>
                  <div className="w-px h-10 bg-neutral-200" />
                  <div className="w-9 h-9 rounded-lg bg-secondary-50 flex items-center justify-center flex-shrink-0">
                    <Stethoscope className="w-4 h-4 text-secondary-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-neutral-800 truncate">{apt.doctorName}</p>
                    <p className="text-xs text-neutral-500 truncate">{apt.reason}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-neutral-500">{apt.date}</p>
                    <StatusBadge status={apt.status} />
                  </div>
                </div>
              ))
            )}
          </div>
        </Card>

        {/* Quick actions */}
        <Card>
          <CardHeader title="Quick Actions" />
          <div className="p-4 space-y-2">
            {[
              { icon: CalendarPlus, label: 'Book Appointment', desc: 'Schedule with a doctor', color: 'bg-secondary-50 text-secondary-600' },
              { icon: FileText, label: 'View Records', desc: 'Your medical history', color: 'bg-primary-50 text-primary-600' },
              { icon: CreditCard, label: 'Payment Plans', desc: 'Manage installments', color: 'bg-warning-50 text-warning-600' },
              { icon: HeartPulse, label: 'Share Records', desc: 'Share with another doctor', color: 'bg-accent-50 text-accent-600' },
            ].map((action) => {
              const Icon = action.icon;
              return (
                <button key={action.label} className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-neutral-50 transition-colors text-left group">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${action.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-neutral-800">{action.label}</p>
                    <p className="text-xs text-neutral-400">{action.desc}</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-neutral-300 group-hover:text-neutral-500 transition-colors" />
                </button>
              );
            })}
          </div>
        </Card>

        {/* Recent records */}
        <Card className="lg:col-span-2">
          <CardHeader title="Recent Medical Records" action={<Button variant="ghost" size="sm">View All <ChevronRight className="w-4 h-4" /></Button>} />
          <div className="divide-y divide-neutral-50">
            {myRecords.slice(0, 4).map((record) => (
              <div key={record.id} className="flex items-center gap-4 p-4 hover:bg-neutral-50 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-primary-50 flex items-center justify-center flex-shrink-0">
                  <FileText className="w-5 h-5 text-primary-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-neutral-800">{record.title}</p>
                  <p className="text-xs text-neutral-500 truncate">{record.description}</p>
                </div>
                <div className="text-right flex-shrink-0">
                  <Badge variant="neutral" size="xs">{record.type}</Badge>
                  <p className="text-xs text-neutral-400 mt-1">{record.date}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* My doctors */}
        <Card>
          <CardHeader title="My Doctors" />
          <div className="p-4 space-y-3">
            {doctors.slice(0, 4).map((doc) => (
              <div key={doc.id} className="flex items-center gap-3 p-2 rounded-lg hover:bg-neutral-50 transition-colors">
                <Avatar src={doc.avatar} alt={doc.name} size="sm" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-neutral-800 truncate">{doc.name}</p>
                  <p className="text-[10px] text-neutral-400">{doc.specialty}</p>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-1">
                    <span className="text-xs font-bold text-neutral-700">{doc.rating}</span>
                    <svg className="w-3 h-3 text-accent-400" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                  </div>
                  <p className="text-[10px] text-neutral-400">{doc.reviewCount}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Payment summary */}
        {myPlans.length > 0 && (
          <Card className="lg:col-span-3">
            <CardHeader title="Payment Plan Summary" />
            <div className="p-5 grid grid-cols-1 md:grid-cols-2 gap-4">
              {myPlans.map((plan) => (
                <div key={plan.id} className="p-4 rounded-xl border border-neutral-200">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <p className="text-sm font-semibold text-neutral-800">{plan.treatmentName}</p>
                      <p className="text-xs text-neutral-400">{plan.doctorName}</p>
                    </div>
                    <StatusBadge status={plan.status} />
                  </div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-neutral-500">Paid ${plan.paidAmount.toLocaleString()} of ${plan.totalAmount.toLocaleString()}</span>
                  </div>
                  <ProgressBar value={plan.paidAmount} max={plan.totalAmount} color="primary" />
                  <div className="flex items-center gap-2 mt-3 text-xs text-neutral-400">
                    <Clock className="w-3 h-3" />
                    {plan.installmentCount - plan.installments.filter((i) => i.status === 'Paid').length} installments remaining
                  </div>
                </div>
              ))}
            </div>
          </Card>
        )}
      </div>
    </PageWrapper>
  );
}
