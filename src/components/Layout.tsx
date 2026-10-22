import { type PageId } from '@/types';
import { currentDoctor, notifications } from '@/data';
import { Avatar } from '@/components/ui';
import {
  LayoutDashboard,
  CalendarDays,
  Users,
  DollarSign,
  Tag,
  Star,
  Repeat,
  Bell,
  Share2,
  Plug,
  Activity,
  HeartPulse,
  Search,
  Settings,
  X,
  CreditCard,
} from 'lucide-react';

const navItems: { id: PageId; label: string; icon: typeof LayoutDashboard; group: string }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, group: 'Overview' },
  { id: 'appointments', label: 'Appointments', icon: CalendarDays, group: 'Overview' },
  { id: 'patients', label: 'Patient Records', icon: Users, group: 'Overview' },
  { id: 'followups', label: 'Follow-ups', icon: Repeat, group: 'Overview' },
  { id: 'collections', label: 'Collections', icon: DollarSign, group: 'Financial' },
  { id: 'payments', label: 'Payments', icon: CreditCard, group: 'Financial' },
  { id: 'rates', label: 'Rates & Fees', icon: Tag, group: 'Financial' },
  { id: 'reviews', label: 'Reviews', icon: Star, group: 'Engagement' },
  { id: 'notifications', label: 'Notifications', icon: Bell, group: 'Engagement' },
  { id: 'share', label: 'Share Records', icon: Share2, group: 'System' },
  { id: 'integrations', label: 'Integrations', icon: Plug, group: 'System' },
];

export function Sidebar({
  currentPage,
  onNavigate,
  mobileOpen,
  onCloseMobile,
}: {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}) {
  const groups = [...new Set(navItems.map((item) => item.group))];

  return (
    <>
      {mobileOpen && <div className="fixed inset-0 bg-neutral-900/40 backdrop-blur-sm z-30 lg:hidden" onClick={onCloseMobile} />}
      <aside
        className={`fixed lg:sticky top-0 left-0 h-screen w-64 bg-white border-r border-neutral-200/80 flex flex-col z-40 transition-transform duration-300 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="flex items-center justify-between px-5 h-16 border-b border-neutral-100">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center shadow-sm shadow-primary-600/30">
              <HeartPulse className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-base font-bold text-neutral-900 leading-none">MediCore</p>
              <p className="text-[10px] text-neutral-400 mt-0.5 font-medium tracking-wider uppercase">Health Platform</p>
            </div>
          </div>
          <button onClick={onCloseMobile} className="lg:hidden w-8 h-8 rounded-lg flex items-center justify-center text-neutral-400 hover:bg-neutral-100">
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto scrollbar-thin px-3 py-4">
          {groups.map((group) => (
            <div key={group} className="mb-5">
              <p className="px-3 mb-2 text-[10px] font-semibold text-neutral-400 uppercase tracking-wider">{group}</p>
              {navItems
                .filter((item) => item.group === group)
                .map((item) => {
                  const Icon = item.icon;
                  const isActive = currentPage === item.id;
                  const unreadCount = item.id === 'notifications' ? notifications.filter((n) => !n.read).length : 0;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        onNavigate(item.id);
                        onCloseMobile();
                      }}
                      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 mb-0.5 ${
                        isActive
                          ? 'bg-primary-50 text-primary-700'
                          : 'text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900'
                      }`}
                    >
                      <Icon className={`w-[18px] h-[18px] ${isActive ? 'text-primary-600' : 'text-neutral-400'}`} />
                      <span className="flex-1 text-left">{item.label}</span>
                      {unreadCount > 0 && (
                        <span className="w-5 h-5 rounded-full bg-error-500 text-white text-[10px] font-bold flex items-center justify-center">
                          {unreadCount}
                        </span>
                      )}
                      {isActive && <span className="w-1.5 h-1.5 rounded-full bg-primary-500" />}
                    </button>
                  );
                })}
            </div>
          ))}
        </nav>

        <div className="border-t border-neutral-100 p-3">
          <div className="flex items-center gap-3 px-2 py-2 rounded-lg hover:bg-neutral-50 cursor-pointer transition-colors">
            <Avatar src={currentDoctor.avatar} alt={currentDoctor.name} size="sm" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-neutral-800 truncate">{currentDoctor.name}</p>
              <p className="text-xs text-neutral-400 truncate">{currentDoctor.specialty}</p>
            </div>
            <Settings className="w-4 h-4 text-neutral-400" />
          </div>
        </div>
      </aside>
    </>
  );
}

export function TopBar({ title, onOpenMobile, onNavigate, onSwitchToPatient }: { title: string; onOpenMobile: () => void; onNavigate: (page: PageId) => void; onSwitchToPatient?: () => void }) {
  const unread = notifications.filter((n) => !n.read).length;
  return (
    <header className="sticky top-0 z-20 bg-white/80 backdrop-blur-md border-b border-neutral-200/60 h-16 flex items-center justify-between px-4 lg:px-6">
      <div className="flex items-center gap-3">
        <button onClick={onOpenMobile} className="lg:hidden w-9 h-9 rounded-lg flex items-center justify-center text-neutral-500 hover:bg-neutral-100">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
        </button>
        <h2 className="text-lg font-semibold text-neutral-900">{title}</h2>
      </div>

      <div className="flex items-center gap-2 lg:gap-3">
        <div className="hidden md:flex items-center gap-2 px-3.5 py-2 rounded-lg bg-neutral-100 border border-neutral-200/60 w-64">
          <Search className="w-4 h-4 text-neutral-400" />
          <input
            placeholder="Search patients, records..."
            className="bg-transparent text-sm text-neutral-700 placeholder:text-neutral-400 outline-none flex-1"
          />
          <kbd className="text-[10px] text-neutral-400 bg-white px-1.5 py-0.5 rounded border border-neutral-200">⌘K</kbd>
        </div>

        <button
          onClick={() => onNavigate('notifications')}
          className="relative w-9 h-9 rounded-lg flex items-center justify-center text-neutral-500 hover:bg-neutral-100 transition-colors"
        >
          <Bell className="w-[18px] h-[18px]" />
          {unread > 0 && <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-error-500 ring-2 ring-white" />}
        </button>

        {onSwitchToPatient && (
          <button
            onClick={onSwitchToPatient}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-secondary-50 hover:bg-secondary-100 text-xs font-medium text-secondary-700 transition-colors"
            title="Switch to Patient Portal"
          >
            <Users className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Patient View</span>
          </button>
        )}

        <div className="flex items-center gap-2 pl-2 lg:pl-3 border-l border-neutral-200">
          <div className="hidden sm:flex flex-col items-end">
            <p className="text-xs font-medium text-neutral-700">{currentDoctor.name}</p>
            <p className="text-[11px] text-neutral-400">{currentDoctor.specialty}</p>
          </div>
          <button onClick={() => onNavigate('dashboard')} className="relative">
            <Avatar src={currentDoctor.avatar} alt={currentDoctor.name} size="sm" />
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-success-500 ring-2 ring-white" />
          </button>
        </div>
      </div>
    </header>
  );
}

export function PageWrapper({ children }: { children: React.ReactNode }) {
  return <div className="animate-fade-in">{children}</div>;
}

export function ActivityFeed({ items }: { items: { icon: typeof Activity; label: string; time: string; color: string }[] }) {
  return (
    <div className="space-y-4">
      {items.map((item, i) => {
        const Icon = item.icon;
        return (
          <div key={i} className="flex items-start gap-3">
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${item.color}`}>
              <Icon className="w-4 h-4" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-neutral-700">{item.label}</p>
              <p className="text-xs text-neutral-400 mt-0.5">{item.time}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
