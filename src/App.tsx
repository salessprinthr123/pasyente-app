import { useState } from 'react';
import { type PageId, type PatientPageId } from '@/types';
import { Sidebar, TopBar } from '@/components/Layout';
import { PatientSidebar, PatientTopBar } from '@/components/PatientLayout';
import { DashboardPage } from '@/pages/DashboardPage';
import { AppointmentsPage } from '@/pages/AppointmentsPage';
import { PatientsPage } from '@/pages/PatientsPage';
import { CollectionsPage } from '@/pages/CollectionsPage';
import { RatesPage } from '@/pages/RatesPage';
import { ReviewsPage } from '@/pages/ReviewsPage';
import { FollowUpsPage } from '@/pages/FollowUpsPage';
import { NotificationsPage } from '@/pages/NotificationsPage';
import { ShareRecordsPage } from '@/pages/ShareRecordsPage';
import { IntegrationsPage } from '@/pages/IntegrationsPage';
import { PaymentsPage } from '@/pages/PaymentsPage';
import { PatientDashboard } from '@/pages/patient/PatientDashboard';
import { PatientAppointments } from '@/pages/patient/PatientAppointments';
import { PatientRecords } from '@/pages/patient/PatientRecords';
import { PatientShareRecords } from '@/pages/patient/PatientShareRecords';
import { PatientFeedback } from '@/pages/patient/PatientFeedback';
import { PatientPayments } from '@/pages/patient/PatientPayments';

const pageTitles: Record<PageId, string> = {
  dashboard: 'Dashboard',
  appointments: 'Appointments',
  patients: 'Patient Records',
  collections: 'Collections',
  payments: 'Payments',
  rates: 'Rates & Fees',
  reviews: 'Reviews',
  followups: 'Follow-ups',
  notifications: 'Notifications',
  share: 'Share Records',
  integrations: 'Integrations',
};

const pages: Record<PageId, React.ComponentType> = {
  dashboard: DashboardPage,
  appointments: AppointmentsPage,
  patients: PatientsPage,
  collections: CollectionsPage,
  payments: PaymentsPage,
  rates: RatesPage,
  reviews: ReviewsPage,
  followups: FollowUpsPage,
  notifications: NotificationsPage,
  share: ShareRecordsPage,
  integrations: IntegrationsPage,
};

const patientPageTitles: Record<PatientPageId, string> = {
  p_dashboard: 'My Dashboard',
  p_appointments: 'Book Appointment',
  p_records: 'My Records',
  p_share: 'Share Records',
  p_feedback: 'Give Feedback',
  p_payments: 'Payment Plans',
};

const patientPages: Record<PatientPageId, React.ComponentType> = {
  p_dashboard: PatientDashboard,
  p_appointments: PatientAppointments,
  p_records: PatientRecords,
  p_share: PatientShareRecords,
  p_feedback: PatientFeedback,
  p_payments: PatientPayments,
};

function App() {
  const [role, setRole] = useState<'doctor' | 'patient'>('doctor');
  const [currentPage, setCurrentPage] = useState<PageId>('dashboard');
  const [patientPage, setPatientPage] = useState<PatientPageId>('p_dashboard');
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const switchToPatient = () => {
    setRole('patient');
    setPatientPage('p_dashboard');
    setMobileSidebarOpen(false);
  };
  const switchToDoctor = () => {
    setRole('doctor');
    setCurrentPage('dashboard');
    setMobileSidebarOpen(false);
  };

  if (role === 'patient') {
    const CurrentPage = patientPages[patientPage];
    return (
      <div className="flex min-h-screen bg-neutral-50">
        <PatientSidebar
          currentPage={patientPage}
          onNavigate={setPatientPage}
          mobileOpen={mobileSidebarOpen}
          onCloseMobile={() => setMobileSidebarOpen(false)}
        />
        <div className="flex-1 flex flex-col min-w-0">
          <PatientTopBar
            title={patientPageTitles[patientPage]}
            onOpenMobile={() => setMobileSidebarOpen(true)}
            onSwitchToDoctor={switchToDoctor}
          />
          <main className="flex-1 p-4 lg:p-6 max-w-[1600px] w-full mx-auto">
            <CurrentPage />
          </main>
        </div>
      </div>
    );
  }

  const CurrentPage = pages[currentPage];

  return (
    <div className="flex min-h-screen bg-neutral-50">
      <Sidebar
        currentPage={currentPage}
        onNavigate={setCurrentPage}
        mobileOpen={mobileSidebarOpen}
        onCloseMobile={() => setMobileSidebarOpen(false)}
      />
      <div className="flex-1 flex flex-col min-w-0">
        <TopBar
          title={pageTitles[currentPage]}
          onOpenMobile={() => setMobileSidebarOpen(true)}
          onNavigate={setCurrentPage}
          onSwitchToPatient={switchToPatient}
        />
        <main className="flex-1 p-4 lg:p-6 max-w-[1600px] w-full mx-auto">
          <CurrentPage />
        </main>
      </div>
    </div>
  );
}

export default App;
