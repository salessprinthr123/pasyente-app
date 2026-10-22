import { appointments, transactions, followUps, patients, reviews, weeklyCollectionData, currentDoctor } from '@/data';
import { Card, CardHeader, StatCard, Avatar, Badge, StatusBadge, StarRating, ProgressBar, Button } from '@/components/ui';
import { PageWrapper, ActivityFeed } from '@/components/Layout';
import { CalendarDays, DollarSign, Users, Repeat, Activity, CheckCircle2, Clock, TrendingUp, CalendarPlus, Stethoscope } from 'lucide-react';

export function DashboardPage() {
  const todayAppts = appointments.filter((a) => a.date === '2026-09-03');
  const completedToday = appointments.filter((a) => a.date === '2026-09-02' && a.status === 'Completed');
  const pendingFollowUps = followUps.filter((f) => f.status === 'Pending' || f.status === 'Overdue');
  const weeklyTotal = weeklyCollectionData.reduce((s, d) => s + d.amount, 0);
  const maxWeekly = Math.max(...weeklyCollectionData.map((d) => d.amount));
  const activePatients = patients.filter((p) => p.status === 'Active').length;
  const recentReviews = reviews.slice(0, 3);

  const activities = [
    { icon: CheckCircle2, label: 'Completed consultation with Robert Kim', time: '25 min ago', color: 'bg-success-100 text-success-600' },
    { icon: DollarSign, label: 'Payment received: $380 from Robert Kim', time: '1 hour ago', color: 'bg-primary-100 text-primary-600' },
    { icon: CalendarPlus, label: 'New appointment booked — Patricia Lee', time: '2 hours ago', color: 'bg-secondary-100 text-secondary-600' },
    { icon: Repeat, label: 'Follow-up scheduled for John Anderson', time: '3 hours ago', color: 'bg-accent-100 text-accent-600' },
    { icon: Stethoscope, label: 'Lab results available for John Anderson', time: '4 hours ago', color: 'bg-warning-100 text-warning-600' },
  ];

  return (
    <PageWrapper>
      {/* Welcome banner */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-2xl p-6 lg:p-7 text-white mb-6 relative overflow-hidden">
        <div className="absolute right-0 top-0 w-48 h-48 bg-white/10 rounded-full -mr-16 -mt-16" />
        <div className="absolute right-20 bottom-0 w-32 h-32 bg-white/5 rounded-full -mb-12" />
        <div className="relative">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs font-medium bg-white/20 px-2.5 py-1 rounded-full">Thursday, Sep 3</span>
            <span className="text-xs text-white/80">Good morning,</span>
          </div>
          <h1 className="text-2xl font-bold">{currentDoctor.name}</h1>
          <p className="text-white/80 text-sm mt-1">You have {todayAppts.length} appointments today and {pendingFollowUps.length} follow-ups pending.</p>
          <div className="flex gap-3 mt-4">
            <Button variant="secondary" size="sm" className="bg-white/15 hover:bg-white/25 text-white border-0">
              <CalendarPlus className="w-4 h-4" /> New Appointment
            </Button>
            <Button variant="ghost" size="sm" className="text-white hover:bg-white/15">
              View Schedule
            </Button>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Today's Appointments" value={String(todayAppts.length)} icon={<CalendarDays className="w-5 h-5" />} trend="2 new" trendUp color="primary" />
        <StatCard label="Weekly Collections" value={`$${(weeklyTotal / 1000).toFixed(1)}k`} icon={<DollarSign className="w-5 h-5" />} trend="12%" trendUp color="success" />
        <StatCard label="Active Patients" value={String(activePatients)} icon={<Users className="w-5 h-5" />} trend="3 new" trendUp color="secondary" />
        <StatCard label="Pending Follow-ups" value={String(pendingFollowUps.length)} icon={<Repeat className="w-5 h-5" />} trend="1 overdue" trendUp={false} color="warning" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Today's schedule */}
        <Card className="lg:col-span-2">
          <CardHeader title="Today's Schedule" subtitle="September 3, 2026" action={<Button variant="outline" size="sm">View all</Button>} />
          <div className="p-4 space-y-2">
            {todayAppts.map((apt) => (
              <div key={apt.id} className="flex items-center gap-4 p-3 rounded-xl hover:bg-neutral-50 transition-colors group">
                <div className="text-center flex-shrink-0 w-14">
                  <p className="text-sm font-bold text-neutral-900">{apt.time}</p>
                  <p className="text-[10px] text-neutral-400">{apt.duration}min</p>
                </div>
                <div className="w-px h-10 bg-neutral-200" />
                <Avatar src={apt.patientAvatar} alt={apt.patientName} size="sm" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-neutral-800 truncate">{apt.patientName}</p>
                  <p className="text-xs text-neutral-500 truncate">{apt.reason}</p>
                </div>
                <div className="hidden sm:block">
                  <Badge variant="neutral" size="xs">{apt.type}</Badge>
                </div>
                <StatusBadge status={apt.status} />
              </div>
            ))}
          </div>
        </Card>

        {/* Weekly collections chart */}
        <Card>
          <CardHeader title="Weekly Collections" subtitle={`Total: $${weeklyTotal.toLocaleString()}`} />
          <div className="p-5">
            <div className="flex items-end justify-between gap-2 h-40">
              {weeklyCollectionData.map((d) => (
                <div key={d.day} className="flex-1 flex flex-col items-center gap-2">
                  <div className="w-full flex items-end justify-center flex-1">
                    <div
                      className="w-full max-w-[28px] rounded-t-md bg-gradient-to-t from-primary-400 to-primary-600 hover:from-primary-500 hover:to-primary-700 transition-all duration-300 cursor-pointer relative group"
                      style={{ height: `${(d.amount / maxWeekly) * 100}%`, minHeight: d.amount > 0 ? '4px' : '0' }}
                    >
                      <span className="absolute -top-7 left-1/2 -translate-x-1/2 text-[10px] font-semibold text-neutral-700 bg-white px-1.5 py-0.5 rounded shadow-sm opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                        ${d.amount}
                      </span>
                    </div>
                  </div>
                  <span className="text-[10px] font-medium text-neutral-400">{d.day}</span>
                </div>
              ))}
            </div>
            <div className="flex items-center gap-2 mt-4 pt-4 border-t border-neutral-100">
              <TrendingUp className="w-4 h-4 text-success-600" />
              <span className="text-xs text-neutral-600">+12% vs last week</span>
            </div>
          </div>
        </Card>

        {/* Follow-ups */}
        <Card className="lg:col-span-2">
          <CardHeader title="Pending Follow-ups" subtitle="Patients needing attention" />
          <div className="divide-y divide-neutral-50">
            {pendingFollowUps.map((f) => (
              <div key={f.id} className="flex items-center gap-4 p-4 hover:bg-neutral-50 transition-colors">
                <Avatar src={f.patientAvatar} alt={f.patientName} size="sm" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-neutral-800">{f.patientName}</p>
                  <p className="text-xs text-neutral-500 truncate">{f.reason}</p>
                </div>
                <div className="text-right hidden sm:block">
                  <p className="text-xs text-neutral-500">Due</p>
                  <p className={`text-sm font-medium ${f.status === 'Overdue' ? 'text-error-600' : 'text-neutral-700'}`}>{f.nextDate}</p>
                </div>
                <StatusBadge status={f.status} />
              </div>
            ))}
          </div>
        </Card>

        {/* Recent activity */}
        <Card>
          <CardHeader title="Recent Activity" />
          <div className="p-5">
            <ActivityFeed items={activities} />
          </div>
        </Card>

        {/* Recent reviews */}
        <Card className="lg:col-span-2">
          <CardHeader title="Recent Reviews" subtitle={`Rating: ${currentDoctor.rating} (${currentDoctor.reviewCount} reviews)`} action={<StarRating rating={currentDoctor.rating} size="md" />} />
          <div className="divide-y divide-neutral-50">
            {recentReviews.map((r) => (
              <div key={r.id} className="p-4 hover:bg-neutral-50 transition-colors">
                <div className="flex items-center gap-3 mb-2">
                  <Avatar src={r.patientAvatar} alt={r.patientName} size="sm" />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-neutral-800">{r.patientName}</p>
                    <StarRating rating={r.rating} />
                  </div>
                  <span className="text-xs text-neutral-400">{r.date}</span>
                </div>
                <p className="text-sm text-neutral-600 line-clamp-2">{r.comment}</p>
              </div>
            ))}
          </div>
        </Card>

        {/* Patient summary */}
        <Card>
          <CardHeader title="Patient Overview" />
          <div className="p-5 space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-neutral-600">Active</span>
                <span className="font-medium text-neutral-800">{activePatients}/{patients.length}</span>
              </div>
              <ProgressBar value={activePatients} max={patients.length} color="primary" />
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-neutral-600">Follow-up rate</span>
                <span className="font-medium text-neutral-800">78%</span>
              </div>
              <ProgressBar value={78} max={100} color="secondary" />
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-neutral-600">Satisfaction</span>
                <span className="font-medium text-neutral-800">{currentDoctor.rating}/5.0</span>
              </div>
              <ProgressBar value={currentDoctor.rating} max={5} color="accent" />
            </div>
            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="text-center p-3 rounded-xl bg-neutral-50">
                <p className="text-xl font-bold text-neutral-900">{completedToday.length + 28}</p>
                <p className="text-xs text-neutral-400 mt-1">This Month</p>
              </div>
              <div className="text-center p-3 rounded-xl bg-neutral-50">
                <p className="text-xl font-bold text-neutral-900">
                  {transactions.filter((t) => t.status === 'Paid').length}
                </p>
                <p className="text-xs text-neutral-400 mt-1">Paid Txns</p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </PageWrapper>
  );
}
