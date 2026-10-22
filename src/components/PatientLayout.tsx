import { type PatientPageId } from '@/types';
import { currentPatient } from '@/data';
import { Avatar } from '@/components/ui';
import {
  LayoutDashboard,
  CalendarPlus,
  FileText,
  Share2,
  Star,
  CreditCard,
  HeartPulse,
  Bell,
  Search,
  Settings,
  X,
} from 'lucide-react';

const patientNavItems: { id: PatientPageId; label: string; icon: typeof LayoutDashboard }[] = [
  { id: 'p_dashboard', label: 'My Dashboard', icon: LayoutDashboard },
  { id: 'p_appointments', label: 'Book Appointment', icon: CalendarPlus },
  { id: 'p_records', label: 'My Records', icon: FileText },
  { id: 'p_share', label: 'Share Records', icon: Share2 },
  { id: 'p_feedback', label: 'Give Feedback', icon: Star },
  { id: 'p_payments', label: 'Payment Plans', icon: CreditCard },
];

export function PatientSidebar({
  currentPage,
  onNavigate,
  mobileOpen,
  onCloseMobile,
}: {
  currentPage: PatientPageId;
  onNavigate: (page: PatientPageId) => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}) {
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
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-secondary-500 to-secondary-700 flex items-center justify-center shadow-sm shadow-secondary-600/30">
              <HeartPulse className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-base font-bold text-neutral-900 leading-none">MediCore</p>
              <p className="text-[10px] text-secondary-500 mt-0.5 font-medium tracking-wider uppercase">Patient Portal</p>
            </div>
          </div>
          <button onClick={onCloseMobile} className="lg:hidden w-8 h-8 rounded-lg flex items-center justify-center text-neutral-400 hover:bg-neutral-100">
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto scrollbar-thin px-3 py-4">
          <p className="px-3 mb-2 text-[10px] font-semibold text-neutral-400 uppercase tracking-wider">Menu</p>
          {patientNavItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  onNavigate(item.id);
                  onCloseMobile();
                }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 mb-0.5 ${
                  isActive
                    ? 'bg-secondary-50 text-secondary-700'
                    : 'text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900'
                }`}
              >
                <Icon className={`w-[18px] h-[18px] ${isActive ? 'text-secondary-600' : 'text-neutral-400'}`} />
                <span className="flex-1 text-left">{item.label}</span>
                {isActive && <span className="w-1.5 h-1.5 rounded-full bg-secondary-500" />}
              </button>
            );
          })}
        </nav>

        <div className="border-t border-neutral-100 p-3">
          <div className="flex items-center gap-3 px-2 py-2 rounded-lg hover:bg-neutral-50 cursor-pointer transition-colors">
            <Avatar src={currentPatient.avatar} alt={currentPatient.name} size="sm" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-neutral-800 truncate">{currentPatient.name}</p>
              <p className="text-xs text-neutral-400 truncate">Patient · {currentPatient.age}y</p>
            </div>
            <Settings className="w-4 h-4 text-neutral-400" />
          </div>
        </div>
      </aside>
    </>
  );
}

export function PatientTopBar({
  title,
  onOpenMobile,
  onSwitchToDoctor,
}: {
  title: string;
  onOpenMobile: () => void;
  onSwitchToDoctor: () => void;
}) {
  return (
    <header className="sticky top-0 z-20 bg-white/80 backdrop-blur-md border-b border-neutral-200/60 h-16 flex items-center justify-between px-4 lg:px-6">
      <div className="flex items-center gap-3">
        <button onClick={onOpenMobile} className="lg:hidden w-9 h-9 rounded-lg flex items-center justify-center text-neutral-500 hover:bg-neutral-100">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
        </button>
        <h2 className="text-lg font-semibold text-neutral-900">{title}</h2>
      </div>

      <div className="flex items-center gap-2 lg:gap-3">
        <div className="hidden md:flex items-center gap-2 px-3.5 py-2 rounded-lg bg-neutral-100 border border-neutral-200/60 w-56">
          <Search className="w-4 h-4 text-neutral-400" />
          <input
            placeholder="Search doctors..."
            className="bg-transparent text-sm text-neutral-700 placeholder:text-neutral-400 outline-none flex-1"
          />
        </div>

        <button className="relative w-9 h-9 rounded-lg flex items-center justify-center text-neutral-500 hover:bg-neutral-100 transition-colors">
          <Bell className="w-[18px] h-[18px]" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-error-500 ring-2 ring-white" />
        </button>

        <button
          onClick={onSwitchToDoctor}
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-neutral-100 hover:bg-neutral-200 text-xs font-medium text-neutral-600 transition-colors"
          title="Switch to Doctor View"
        >
          <HeartPulse className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Doctor View</span>
        </button>

        <div className="flex items-center gap-2 pl-2 lg:pl-3 border-l border-neutral-200">
          <Avatar src={currentPatient.avatar} alt={currentPatient.name} size="sm" />
          <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-success-500 ring-2 ring-white hidden" />
        </div>
      </div>
    </header>
  );
}
