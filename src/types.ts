export type PageId =
  | 'dashboard'
  | 'appointments'
  | 'patients'
  | 'collections'
  | 'rates'
  | 'reviews'
  | 'followups'
  | 'notifications'
  | 'share'
  | 'integrations'
  | 'payments';

export type PatientPageId =
  | 'p_dashboard'
  | 'p_appointments'
  | 'p_records'
  | 'p_share'
  | 'p_feedback'
  | 'p_payments';

export interface PaymentPlan {
  id: string;
  patientId: string;
  patientName: string;
  patientAvatar: string;
  treatmentName: string;
  doctorName: string;
  totalAmount: number;
  paidAmount: number;
  installmentCount: number;
  installments: Installment[];
  status: 'Active' | 'Completed' | 'Overdue';
  createdAt: string;
  frequency: 'Weekly' | 'Bi-weekly' | 'Monthly';
}

export interface Installment {
  id: string;
  amount: number;
  dueDate: string;
  paidDate: string | null;
  status: 'Paid' | 'Pending' | 'Overdue';
  method: 'Cash' | 'Card' | 'Insurance' | 'Bank Transfer' | null;
}

export interface PaymentRecord {
  id: string;
  patientId: string;
  patientName: string;
  patientAvatar: string;
  amount: number;
  date: string;
  method: 'Cash' | 'Card' | 'Insurance' | 'Bank Transfer';
  description: string;
  planId: string | null;
  doctorName: string;
}

export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  avatar: string;
  rating: number;
  reviewCount: number;
  email: string;
  phone: string;
}

export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: 'Male' | 'Female';
  avatar: string;
  phone: string;
  email: string;
  bloodType: string;
  lastVisit: string;
  status: 'Active' | 'Inactive';
}

export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  patientAvatar: string;
  doctorId: string;
  doctorName: string;
  date: string;
  time: string;
  duration: number;
  type: 'Consultation' | 'Follow-up' | 'Procedure' | 'Check-up';
  status: 'Scheduled' | 'Confirmed' | 'Completed' | 'Cancelled' | 'No-show';
  reason: string;
}

export interface Transaction {
  id: string;
  patientName: string;
  patientAvatar: string;
  date: string;
  description: string;
  amount: number;
  type: 'Consultation' | 'Procedure' | 'Lab' | 'Follow-up';
  status: 'Paid' | 'Pending' | 'Overdue';
  method: 'Cash' | 'Card' | 'Insurance' | 'Bank Transfer';
}

export interface Review {
  id: string;
  patientName: string;
  patientAvatar: string;
  doctorName: string;
  clinicName: string;
  rating: number;
  date: string;
  comment: string;
  helpful: number;
}

export interface RateItem {
  id: string;
  service: string;
  category: 'Consultation' | 'Procedure' | 'Lab Test' | 'Follow-up';
  doctorName: string;
  hospitalRate: number;
  professionalFee: number;
  total: number;
}

export interface MedicalRecord {
  id: string;
  patientId: string;
  date: string;
  type: 'Consultation' | 'Diagnosis' | 'Prescription' | 'Procedure' | 'Lab Result' | 'X-Ray';
  title: string;
  description: string;
  doctorName: string;
  attachments?: string[];
}

export interface FollowUp {
  id: string;
  patientId: string;
  patientName: string;
  patientAvatar: string;
  lastVisit: string;
  nextDate: string;
  reason: string;
  status: 'Pending' | 'Scheduled' | 'Completed' | 'Overdue';
  priority: 'High' | 'Medium' | 'Low';
  doctorName: string;
}

export interface Notification {
  id: string;
  type: 'appointment' | 'followup' | 'reminder' | 'system' | 'result';
  title: string;
  message: string;
  time: string;
  read: boolean;
  priority: 'high' | 'normal' | 'low';
}

export interface SharedRecord {
  id: string;
  patientName: string;
  patientAvatar: string;
  sharedWith: string;
  sharedWithRole: string;
  records: string[];
  date: string;
  expiry: string;
  status: 'Active' | 'Expired' | 'Revoked';
}

export interface Integration {
  id: string;
  name: string;
  type: 'X-Ray' | 'Lab' | 'EHR' | 'Imaging' | 'Pharmacy';
  status: 'Connected' | 'Disconnected' | 'Error';
  lastSync: string;
  logo: string;
  description: string;
  apiEndpoint: string;
}
