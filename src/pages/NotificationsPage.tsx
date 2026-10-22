import { useState } from 'react';
import { notifications as initialNotifications } from '@/data';
import { Card, CardHeader, Badge, SectionHeader, Button, StatCard, EmptyState } from '@/components/ui';
import { PageWrapper } from '@/components/Layout';
import { Bell, CalendarCheck, Repeat, FileText, Settings, AlertCircle, CheckCheck, MailOpen, Trash2 } from 'lucide-react';

const typeConfig: Record<string, { icon: typeof Bell; color: string; bg: string }> = {
  appointment: { icon: CalendarCheck, color: 'text-secondary-600', bg: 'bg-secondary-50' },
  followup: { icon: Repeat, color: 'text-primary-600', bg: 'bg-primary-50' },
  result: { icon: FileText, color: 'text-accent-600', bg: 'bg-accent-50' },
  reminder: { icon: Bell, color: 'text-warning-600', bg: 'bg-warning-50' },
  system: { icon: Settings, color: 'text-neutral-600', bg: 'bg-neutral-100' },
};

export function NotificationsPage() {
  const [notifications, setNotifications] = useState(initialNotifications);
  const [filter, setFilter] = useState<'all' | 'unread'>('all');

  const filtered = filter === 'all' ? notifications : notifications.filter((n) => !n.read);
  const unread = notifications.filter((n) => !n.read).length;

  const markRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };
  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };
  const deleteNotif = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  const appointmentCount = notifications.filter((n) => n.type === 'appointment').length;
  const followupCount = notifications.filter((n) => n.type === 'followup').length;
  const resultCount = notifications.filter((n) => n.type === 'result').length;

  return (
    <PageWrapper>
      <SectionHeader
        title="Notifications"
        subtitle="Appointment reminders, follow-up alerts, and system updates"
        action={
          <Button variant="outline" onClick={markAllRead} disabled={unread === 0}>
            <CheckCheck className="w-4 h-4" /> Mark All Read
          </Button>
        }
      />

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Unread" value={String(unread)} icon={<Bell className="w-5 h-5" />} color="primary" />
        <StatCard label="Appointment Alerts" value={String(appointmentCount)} icon={<CalendarCheck className="w-5 h-5" />} color="secondary" />
        <StatCard label="Follow-up Reminders" value={String(followupCount)} icon={<Repeat className="w-5 h-5" />} color="success" />
        <StatCard label="Results Available" value={String(resultCount)} icon={<FileText className="w-5 h-5" />} color="accent" />
      </div>

      {/* Filter tabs */}
      <div className="flex items-center gap-2 mb-5">
        <button
          onClick={() => setFilter('all')}
          className={`px-4 py-2 text-sm font-medium rounded-lg transition-all ${filter === 'all' ? 'bg-white border border-neutral-200 text-neutral-900 shadow-sm' : 'text-neutral-500 hover:bg-white/50'}`}
        >
          All ({notifications.length})
        </button>
        <button
          onClick={() => setFilter('unread')}
          className={`px-4 py-2 text-sm font-medium rounded-lg transition-all ${filter === 'unread' ? 'bg-white border border-neutral-200 text-neutral-900 shadow-sm' : 'text-neutral-500 hover:bg-white/50'}`}
        >
          Unread ({unread})
        </button>
      </div>

      {/* Notifications list */}
      <Card>
        <CardHeader title="Recent Notifications" />
        <div className="divide-y divide-neutral-50">
          {filtered.length === 0 ? (
            <EmptyState icon={<MailOpen className="w-6 h-6" />} title="You're all caught up" description="No unread notifications" />
          ) : (
            filtered.map((n) => {
              const config = typeConfig[n.type] || typeConfig.system;
              const Icon = config.icon;
              return (
                <div
                  key={n.id}
                  className={`flex items-start gap-4 p-4 transition-colors group ${!n.read ? 'bg-primary-50/30' : 'hover:bg-neutral-50'}`}
                >
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${config.bg}`}>
                    <Icon className={`w-5 h-5 ${config.color}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className={`text-sm ${!n.read ? 'font-semibold text-neutral-900' : 'font-medium text-neutral-700'}`}>{n.title}</p>
                      {!n.read && <span className="w-2 h-2 rounded-full bg-primary-500 flex-shrink-0" />}
                      {n.priority === 'high' && <Badge variant="error" size="xs">High</Badge>}
                    </div>
                    <p className="text-sm text-neutral-500 mt-0.5">{n.message}</p>
                    <p className="text-xs text-neutral-400 mt-1">{n.time}</p>
                  </div>
                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    {!n.read && (
                      <button
                        onClick={() => markRead(n.id)}
                        className="w-7 h-7 rounded-lg hover:bg-neutral-100 flex items-center justify-center text-neutral-400 hover:text-primary-600"
                        title="Mark as read"
                      >
                        <CheckCheck className="w-3.5 h-3.5" />
                      </button>
                    )}
                    <button
                      onClick={() => deleteNotif(n.id)}
                      className="w-7 h-7 rounded-lg hover:bg-neutral-100 flex items-center justify-center text-neutral-400 hover:text-error-600"
                      title="Delete"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </Card>
    </PageWrapper>
  );
}
