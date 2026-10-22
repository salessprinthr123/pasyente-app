import type {
  Doctor,
  Patient,
  Appointment,
  Transaction,
  Review,
  RateItem,
  MedicalRecord,
  FollowUp,
  Notification,
  SharedRecord,
  Integration,
  PaymentPlan,
  PaymentRecord,
} from './types';

export const currentDoctor: Doctor = {
  id: 'd1',
  name: 'Dr. Sarah Mitchell',
  specialty: 'Cardiologist',
  avatar: 'https://i.pravatar.cc/150?img=47',
  rating: 4.8,
  reviewCount: 127,
  email: 'sarah.mitchell@medicore.com',
  phone: '+1 (555) 123-4567',
};

export const doctors: Doctor[] = [
  currentDoctor,
  { id: 'd2', name: 'Dr. James Chen', specialty: 'Dermatologist', avatar: 'https://i.pravatar.cc/150?img=12', rating: 4.6, reviewCount: 89, email: 'james.chen@medicore.com', phone: '+1 (555) 234-5678' },
  { id: 'd3', name: 'Dr. Emily Rodriguez', specialty: 'Pediatrician', avatar: 'https://i.pravatar.cc/150?img=44', rating: 4.9, reviewCount: 203, email: 'emily.r@medicore.com', phone: '+1 (555) 345-6789' },
  { id: 'd4', name: 'Dr. Michael Okoro', specialty: 'Neurologist', avatar: 'https://i.pravatar.cc/150?img=33', rating: 4.7, reviewCount: 156, email: 'm.okoro@medicore.com', phone: '+1 (555) 456-7890' },
  { id: 'd5', name: 'Dr. Priya Sharma', specialty: 'Orthopedic Surgeon', avatar: 'https://i.pravatar.cc/150?img=48', rating: 4.5, reviewCount: 72, email: 'priya.s@medicore.com', phone: '+1 (555) 567-8901' },
];

export const patients: Patient[] = [
  { id: 'p1', name: 'John Anderson', age: 54, gender: 'Male', avatar: 'https://i.pravatar.cc/150?img=11', phone: '+1 (555) 111-2222', email: 'john.a@email.com', bloodType: 'O+', lastVisit: '2026-08-28', status: 'Active' },
  { id: 'p2', name: 'Maria Garcia', age: 38, gender: 'Female', avatar: 'https://i.pravatar.cc/150?img=23', phone: '+1 (555) 222-3333', email: 'maria.g@email.com', bloodType: 'A-', lastVisit: '2026-08-25', status: 'Active' },
  { id: 'p3', name: 'Robert Kim', age: 61, gender: 'Male', avatar: 'https://i.pravatar.cc/150?img=15', phone: '+1 (555) 333-4444', email: 'robert.k@email.com', bloodType: 'B+', lastVisit: '2026-08-20', status: 'Active' },
  { id: 'p4', name: 'Jennifer Walsh', age: 29, gender: 'Female', avatar: 'https://i.pravatar.cc/150?img=24', phone: '+1 (555) 444-5555', email: 'jennifer.w@email.com', bloodType: 'AB+', lastVisit: '2026-08-15', status: 'Active' },
  { id: 'p5', name: 'David Thompson', age: 47, gender: 'Male', avatar: 'https://i.pravatar.cc/150?img=13', phone: '+1 (555) 555-6666', email: 'david.t@email.com', bloodType: 'O-', lastVisit: '2026-07-30', status: 'Inactive' },
  { id: 'p6', name: 'Lisa Zhang', age: 33, gender: 'Female', avatar: 'https://i.pravatar.cc/150?img=32', phone: '+1 (555) 666-7777', email: 'lisa.z@email.com', bloodType: 'A+', lastVisit: '2026-08-30', status: 'Active' },
  { id: 'p7', name: 'William Foster', age: 68, gender: 'Male', avatar: 'https://i.pravatar.cc/150?img=17', phone: '+1 (555) 777-8888', email: 'william.f@email.com', bloodType: 'B-', lastVisit: '2026-08-22', status: 'Active' },
  { id: 'p8', name: 'Patricia Lee', age: 45, gender: 'Female', avatar: 'https://i.pravatar.cc/150?img=31', phone: '+1 (555) 888-9999', email: 'patricia.l@email.com', bloodType: 'O+', lastVisit: '2026-08-18', status: 'Active' },
];

export const appointments: Appointment[] = [
  { id: 'a1', patientId: 'p1', patientName: 'John Anderson', patientAvatar: 'https://i.pravatar.cc/150?img=11', doctorId: 'd1', doctorName: 'Dr. Sarah Mitchell', date: '2026-09-03', time: '09:00', duration: 30, type: 'Consultation', status: 'Confirmed', reason: 'Chest pain follow-up' },
  { id: 'a2', patientId: 'p2', patientName: 'Maria Garcia', patientAvatar: 'https://i.pravatar.cc/150?img=23', doctorId: 'd1', doctorName: 'Dr. Sarah Mitchell', date: '2026-09-03', time: '10:00', duration: 45, type: 'Consultation', status: 'Scheduled', reason: 'Annual cardiac check-up' },
  { id: 'a3', patientId: 'p6', patientName: 'Lisa Zhang', patientAvatar: 'https://i.pravatar.cc/150?img=32', doctorId: 'd1', doctorName: 'Dr. Sarah Mitchell', date: '2026-09-03', time: '11:30', duration: 30, type: 'Follow-up', status: 'Confirmed', reason: 'Post-treatment review' },
  { id: 'a4', patientId: 'p3', patientName: 'Robert Kim', patientAvatar: 'https://i.pravatar.cc/150?img=15', doctorId: 'd1', doctorName: 'Dr. Sarah Mitchell', date: '2026-09-03', time: '14:00', duration: 60, type: 'Procedure', status: 'Confirmed', reason: 'Echocardiogram' },
  { id: 'a5', patientId: 'p7', patientName: 'William Foster', patientAvatar: 'https://i.pravatar.cc/150?img=17', doctorId: 'd1', doctorName: 'Dr. Sarah Mitchell', date: '2026-09-04', time: '09:30', duration: 30, type: 'Consultation', status: 'Scheduled', reason: 'Hypertension management' },
  { id: 'a6', patientId: 'p4', patientName: 'Jennifer Walsh', patientAvatar: 'https://i.pravatar.cc/150?img=24', doctorId: 'd1', doctorName: 'Dr. Sarah Mitchell', date: '2026-09-04', time: '10:30', duration: 30, type: 'Check-up', status: 'Scheduled', reason: 'Routine wellness exam' },
  { id: 'a7', patientId: 'p8', patientName: 'Patricia Lee', patientAvatar: 'https://i.pravatar.cc/150?img=31', doctorId: 'd1', doctorName: 'Dr. Sarah Mitchell', date: '2026-09-04', time: '13:00', duration: 45, type: 'Consultation', status: 'Scheduled', reason: 'Palpitations evaluation' },
  { id: 'a8', patientId: 'p1', patientName: 'John Anderson', patientAvatar: 'https://i.pravatar.cc/150?img=11', doctorId: 'd1', doctorName: 'Dr. Sarah Mitchell', date: '2026-09-02', time: '09:00', duration: 30, type: 'Check-up', status: 'Completed', reason: 'Blood pressure check' },
  { id: 'a9', patientId: 'p3', patientName: 'Robert Kim', patientAvatar: 'https://i.pravatar.cc/150?img=15', doctorId: 'd1', doctorName: 'Dr. Sarah Mitchell', date: '2026-09-02', time: '10:30', duration: 30, type: 'Follow-up', status: 'Completed', reason: 'Medication review' },
  { id: 'a10', patientId: 'p5', patientName: 'David Thompson', patientAvatar: 'https://i.pravatar.cc/150?img=13', doctorId: 'd1', doctorName: 'Dr. Sarah Mitchell', date: '2026-09-01', time: '14:00', duration: 30, type: 'Consultation', status: 'Cancelled', reason: 'Patient rescheduled' },
];

export const transactions: Transaction[] = [
  { id: 't1', patientName: 'John Anderson', patientAvatar: 'https://i.pravatar.cc/150?img=11', date: '2026-09-02', description: 'Cardiac consultation', amount: 250, type: 'Consultation', status: 'Paid', method: 'Card' },
  { id: 't2', patientName: 'Robert Kim', patientAvatar: 'https://i.pravatar.cc/150?img=15', date: '2026-09-02', description: 'Follow-up visit + ECG', amount: 380, type: 'Follow-up', status: 'Paid', method: 'Insurance' },
  { id: 't3', patientName: 'Maria Garcia', patientAvatar: 'https://i.pravatar.cc/150?img=23', date: '2026-08-25', description: 'Annual check-up', amount: 320, type: 'Consultation', status: 'Paid', method: 'Cash' },
  { id: 't4', patientName: 'Lisa Zhang', patientAvatar: 'https://i.pravatar.cc/150?img=32', date: '2026-08-30', description: 'Echocardiogram procedure', amount: 1200, type: 'Procedure', status: 'Paid', method: 'Card' },
  { id: 't5', patientName: 'William Foster', patientAvatar: 'https://i.pravatar.cc/150?img=17', date: '2026-08-22', description: 'Holter monitor + analysis', amount: 650, type: 'Procedure', status: 'Pending', method: 'Bank Transfer' },
  { id: 't6', patientName: 'Patricia Lee', patientAvatar: 'https://i.pravatar.cc/150?img=31', date: '2026-08-18', description: 'Blood panel lab work', amount: 180, type: 'Lab', status: 'Paid', method: 'Card' },
  { id: 't7', patientName: 'David Thompson', patientAvatar: 'https://i.pravatar.cc/150?img=13', date: '2026-07-30', description: 'Consultation + stress test', amount: 540, type: 'Consultation', status: 'Overdue', method: 'Insurance' },
  { id: 't8', patientName: 'Jennifer Walsh', patientAvatar: 'https://i.pravatar.cc/150?img=24', date: '2026-08-15', description: 'Wellness examination', amount: 200, type: 'Consultation', status: 'Paid', method: 'Cash' },
  { id: 't9', patientName: 'John Anderson', patientAvatar: 'https://i.pravatar.cc/150?img=11', date: '2026-08-28', description: 'Lipid panel lab', amount: 120, type: 'Lab', status: 'Pending', method: 'Card' },
  { id: 't10', patientName: 'Robert Kim', patientAvatar: 'https://i.pravatar.cc/150?img=15', date: '2026-08-20', description: 'Cardiac catheterization', amount: 3500, type: 'Procedure', status: 'Paid', method: 'Insurance' },
];

export const reviews: Review[] = [
  { id: 'r1', patientName: 'John Anderson', patientAvatar: 'https://i.pravatar.cc/150?img=11', doctorName: 'Dr. Sarah Mitchell', clinicName: 'MediCore Heart Center', rating: 5, date: '2026-08-28', comment: 'Dr. Mitchell was incredibly thorough and took the time to explain my condition in detail. The staff was professional and the facility was clean and modern.', helpful: 12 },
  { id: 'r2', patientName: 'Maria Garcia', patientAvatar: 'https://i.pravatar.cc/150?img=23', doctorName: 'Dr. Sarah Mitchell', clinicName: 'MediCore Heart Center', rating: 5, date: '2026-08-25', comment: 'Excellent experience from booking to consultation. Dr. Mitchell is attentive and genuinely cares about her patients. Highly recommended!', helpful: 8 },
  { id: 'r3', patientName: 'Robert Kim', patientAvatar: 'https://i.pravatar.cc/150?img=15', doctorName: 'Dr. Sarah Mitchell', clinicName: 'MediCore Heart Center', rating: 4, date: '2026-08-20', comment: 'Very knowledgeable doctor. The wait time was a bit long but the quality of care made up for it. Would definitely recommend.', helpful: 5 },
  { id: 'r4', patientName: 'Lisa Zhang', patientAvatar: 'https://i.pravatar.cc/150?img=32', doctorName: 'Dr. Sarah Mitchell', clinicName: 'MediCore Heart Center', rating: 5, date: '2026-08-30', comment: 'After my procedure, Dr. Mitchell followed up personally to check on my recovery. This level of care is rare and deeply appreciated.', helpful: 15 },
  { id: 'r5', patientName: 'William Foster', patientAvatar: 'https://i.pravatar.cc/150?img=17', doctorName: 'Dr. Sarah Mitchell', clinicName: 'MediCore Heart Center', rating: 4, date: '2026-08-22', comment: 'Good experience overall. The online booking system made scheduling easy and the reminders were helpful.', helpful: 3 },
  { id: 'r6', patientName: 'Patricia Lee', patientAvatar: 'https://i.pravatar.cc/150?img=31', doctorName: 'Dr. James Chen', clinicName: 'MediCore Skin Clinic', rating: 5, date: '2026-08-18', comment: 'Dr. Chen is fantastic! My skin has never looked better. The treatment plan was clear and effective.', helpful: 7 },
];

export const rates: RateItem[] = [
  { id: 'ra1', service: 'General Cardiac Consultation', category: 'Consultation', doctorName: 'Dr. Sarah Mitchell', hospitalRate: 80, professionalFee: 170, total: 250 },
  { id: 'ra2', service: 'Echocardiogram', category: 'Procedure', doctorName: 'Dr. Sarah Mitchell', hospitalRate: 400, professionalFee: 800, total: 1200 },
  { id: 'ra3', service: 'Cardiac Catheterization', category: 'Procedure', doctorName: 'Dr. Sarah Mitchell', hospitalRate: 1200, professionalFee: 2300, total: 3500 },
  { id: 'ra4', service: 'Follow-up Consultation', category: 'Follow-up', doctorName: 'Dr. Sarah Mitchell', hospitalRate: 50, professionalFee: 200, total: 250 },
  { id: 'ra5', service: 'ECG / Stress Test', category: 'Procedure', doctorName: 'Dr. Sarah Mitchell', hospitalRate: 150, professionalFee: 390, total: 540 },
  { id: 'ra6', service: 'Dermatology Consultation', category: 'Consultation', doctorName: 'Dr. James Chen', hospitalRate: 60, professionalFee: 140, total: 200 },
  { id: 'ra7', service: 'Skin Biopsy', category: 'Procedure', doctorName: 'Dr. James Chen', hospitalRate: 200, professionalFee: 450, total: 650 },
  { id: 'ra8', service: 'Pediatric Consultation', category: 'Consultation', doctorName: 'Dr. Emily Rodriguez', hospitalRate: 50, professionalFee: 150, total: 200 },
  { id: 'ra9', service: 'Neurological Assessment', category: 'Consultation', doctorName: 'Dr. Michael Okoro', hospitalRate: 100, professionalFee: 250, total: 350 },
  { id: 'ra10', service: 'Orthopedic Surgery (Minor)', category: 'Procedure', doctorName: 'Dr. Priya Sharma', hospitalRate: 2000, professionalFee: 3000, total: 5000 },
];

export const medicalRecords: MedicalRecord[] = [
  { id: 'm1', patientId: 'p1', date: '2026-08-28', type: 'Consultation', title: 'Cardiac Consultation', description: 'Patient reports intermittent chest pain. BP 140/90, HR 78. Recommended lifestyle changes and follow-up stress test.', doctorName: 'Dr. Sarah Mitchell' },
  { id: 'm2', patientId: 'p1', date: '2026-08-28', type: 'Prescription', title: 'Atorvastatin 20mg', description: 'Once daily at bedtime. 90-day supply with one refill.', doctorName: 'Dr. Sarah Mitchell' },
  { id: 'm3', patientId: 'p1', date: '2026-08-28', type: 'Lab Result', title: 'Lipid Panel', description: 'Total cholesterol: 210 mg/dL (borderline). LDL: 145 mg/dL (high). HDL: 45 mg/dL. Triglycerides: 180 mg/dL.', doctorName: 'Dr. Sarah Mitchell' },
  { id: 'm4', patientId: 'p1', date: '2026-07-15', type: 'X-Ray', title: 'Chest X-Ray', description: 'No acute cardiopulmonary findings. Heart size normal. Lungs clear.', doctorName: 'Dr. Sarah Mitchell', attachments: ['chest_xray_0715.dcm'] },
  { id: 'm5', patientId: 'p1', date: '2026-06-01', type: 'Diagnosis', title: 'Hypertension Stage 1', description: 'Diagnosed with Stage 1 hypertension. Started on Lisinopril 10mg daily.', doctorName: 'Dr. Sarah Mitchell' },
  { id: 'm6', patientId: 'p2', date: '2026-08-25', type: 'Consultation', title: 'Annual Cardiac Check-up', description: 'Overall cardiovascular health good. ECG normal. Recommended continued exercise and balanced diet.', doctorName: 'Dr. Sarah Mitchell' },
  { id: 'm7', patientId: 'p3', date: '2026-08-20', type: 'Procedure', title: 'Cardiac Catheterization', description: 'Coronary angiography performed. No significant blockage found. LAD, LCX, RCA all patent.', doctorName: 'Dr. Sarah Mitchell' },
  { id: 'm8', patientId: 'p3', date: '2026-08-20', type: 'Prescription', title: 'Metoprolol 25mg', description: 'Twice daily for blood pressure management post-procedure.', doctorName: 'Dr. Sarah Mitchell' },
  { id: 'm9', patientId: 'p6', date: '2026-08-30', type: 'Procedure', title: 'Echocardiogram', description: 'Normal left ventricular function. EF 60%. No valvular abnormalities. Mild tricuspid regurgitation.', doctorName: 'Dr. Sarah Mitchell' },
  { id: 'm10', patientId: 'p7', date: '2026-08-22', type: 'Diagnosis', title: 'Essential Hypertension', description: 'Stage 2 hypertension diagnosed. BP 160/100 on three readings. Started on dual therapy.', doctorName: 'Dr. Sarah Mitchell' },
];

export const followUps: FollowUp[] = [
  { id: 'f1', patientId: 'p1', patientName: 'John Anderson', patientAvatar: 'https://i.pravatar.cc/150?img=11', lastVisit: '2026-08-28', nextDate: '2026-09-15', reason: 'Review lipid panel results and adjust medication', status: 'Scheduled', priority: 'High', doctorName: 'Dr. Sarah Mitchell' },
  { id: 'f2', patientId: 'p3', patientName: 'Robert Kim', patientAvatar: 'https://i.pravatar.cc/150?img=15', lastVisit: '2026-08-20', nextDate: '2026-09-10', reason: 'Post-catheterization recovery check', status: 'Pending', priority: 'High', doctorName: 'Dr. Sarah Mitchell' },
  { id: 'f3', patientId: 'p7', patientName: 'William Foster', patientAvatar: 'https://i.pravatar.cc/150?img=17', lastVisit: '2026-08-22', nextDate: '2026-09-05', reason: 'Blood pressure monitoring review', status: 'Pending', priority: 'Medium', doctorName: 'Dr. Sarah Mitchell' },
  { id: 'f4', patientId: 'p5', patientName: 'David Thompson', patientAvatar: 'https://i.pravatar.cc/150?img=13', lastVisit: '2026-07-30', nextDate: '2026-08-30', reason: 'Stress test results discussion', status: 'Overdue', priority: 'High', doctorName: 'Dr. Sarah Mitchell' },
  { id: 'f5', patientId: 'p8', patientName: 'Patricia Lee', patientAvatar: 'https://i.pravatar.cc/150?img=31', lastVisit: '2026-08-18', nextDate: '2026-09-20', reason: 'Monitor palpitations and adjust treatment', status: 'Scheduled', priority: 'Medium', doctorName: 'Dr. Sarah Mitchell' },
  { id: 'f6', patientId: 'p2', patientName: 'Maria Garcia', patientAvatar: 'https://i.pravatar.cc/150?img=23', lastVisit: '2026-08-25', nextDate: '2027-08-25', reason: 'Annual cardiac check-up', status: 'Completed', priority: 'Low', doctorName: 'Dr. Sarah Mitchell' },
  { id: 'f7', patientId: 'p6', patientName: 'Lisa Zhang', patientAvatar: 'https://i.pravatar.cc/150?img=32', lastVisit: '2026-08-30', nextDate: '2026-09-30', reason: 'Post-echocardiogram follow-up', status: 'Scheduled', priority: 'Low', doctorName: 'Dr. Sarah Mitchell' },
];

export const notifications: Notification[] = [
  { id: 'n1', type: 'appointment', title: 'Appointment Confirmed', message: 'John Anderson confirmed for 9:00 AM today — Chest pain follow-up', time: '10 min ago', read: false, priority: 'high' },
  { id: 'n2', type: 'followup', title: 'Follow-up Overdue', message: 'David Thompson is 4 days overdue for stress test results discussion', time: '1 hour ago', read: false, priority: 'high' },
  { id: 'n3', type: 'result', title: 'Lab Results Available', message: 'Lipid panel results for John Anderson are now available', time: '2 hours ago', read: false, priority: 'normal' },
  { id: 'n4', type: 'reminder', title: 'Upcoming Appointment', message: 'Echocardiogram with Robert Kim at 2:00 PM today', time: '3 hours ago', read: true, priority: 'normal' },
  { id: 'n5', type: 'appointment', title: 'New Booking', message: 'Jennifer Walsh booked a wellness exam for Sep 4 at 10:30 AM', time: '5 hours ago', read: true, priority: 'low' },
  { id: 'n6', type: 'system', title: 'X-Ray Integration Synced', message: 'RadiLink successfully synced 3 new images from last batch', time: '6 hours ago', read: true, priority: 'low' },
  { id: 'n7', type: 'followup', title: 'Follow-up Reminder', message: 'William Foster needs BP monitoring review in 2 days', time: '8 hours ago', read: true, priority: 'normal' },
  { id: 'n8', type: 'system', title: 'Payment Received', message: '$380 payment received from Robert Kim for follow-up visit', time: '1 day ago', read: true, priority: 'low' },
];

export const sharedRecords: SharedRecord[] = [
  { id: 's1', patientName: 'John Anderson', patientAvatar: 'https://i.pravatar.cc/150?img=11', sharedWith: 'Dr. Michael Okoro', sharedWithRole: 'Neurologist', records: ['Lipid Panel', 'ECG Results', 'Chest X-Ray'], date: '2026-08-28', expiry: '2026-09-28', status: 'Active' },
  { id: 's2', patientName: 'Maria Garcia', patientAvatar: 'https://i.pravatar.cc/150?img=23', sharedWith: 'Dr. James Chen', sharedWithRole: 'Dermatologist', records: ['Annual Check-up Notes', 'ECG Results'], date: '2026-08-25', expiry: '2026-09-25', status: 'Active' },
  { id: 's3', patientName: 'Robert Kim', patientAvatar: 'https://i.pravatar.cc/150?img=15', sharedWith: 'Dr. Priya Sharma', sharedWithRole: 'Orthopedic Surgeon', records: ['Cardiac Catheterization Report', 'Post-Procedure Notes'], date: '2026-08-20', expiry: '2026-08-30', status: 'Expired' },
  { id: 's4', patientName: 'Lisa Zhang', patientAvatar: 'https://i.pravatar.cc/150?img=32', sharedWith: 'Dr. Emily Rodriguez', sharedWithRole: 'Pediatrician', records: ['Echocardiogram Report'], date: '2026-08-30', expiry: '2026-09-30', status: 'Active' },
  { id: 's5', patientName: 'William Foster', patientAvatar: 'https://i.pravatar.cc/150?img=17', sharedWith: 'City General Hospital', sharedWithRole: 'Cardiology Dept', records: ['Hypertension Diagnosis', 'Medication List', 'BP Log'], date: '2026-08-22', expiry: '2026-09-22', status: 'Active' },
  { id: 's6', patientName: 'Patricia Lee', patientAvatar: 'https://i.pravatar.cc/150?img=31', sharedWith: 'Dr. Sarah Mitchell', sharedWithRole: 'Cardiologist', records: ['Blood Panel Results'], date: '2026-07-10', expiry: '2026-08-10', status: 'Revoked' },
];

export const integrations: Integration[] = [
  { id: 'i1', name: 'RadiLink X-Ray', type: 'X-Ray', status: 'Connected', lastSync: '5 min ago', logo: '📷', description: 'Digital X-ray and imaging integration with DICOM support', apiEndpoint: 'https://api.radilink.com/v2' },
  { id: 'i2', name: 'LabConnect Pro', type: 'Lab', status: 'Connected', lastSync: '1 hour ago', logo: '🔬', description: 'Laboratory results auto-import and synchronization', apiEndpoint: 'https://api.labconnect.pro/v1' },
  { id: 'i3', name: 'MediRecord EHR', type: 'EHR', status: 'Connected', lastSync: '2 hours ago', logo: '📋', description: 'Electronic health records exchange with HL7 FHIR standard', apiEndpoint: 'https://api.medirecord.com/fhir' },
  { id: 'i4', name: 'ImagingSuite MRI', type: 'Imaging', status: 'Error', lastSync: '3 hours ago', logo: '🧲', description: 'MRI scan integration and 3D imaging support', apiEndpoint: 'https://api.imagingsuite.com/v3' },
  { id: 'i5', name: 'PharmaDirect', type: 'Pharmacy', status: 'Disconnected', lastSync: '2 days ago', logo: '💊', description: 'E-prescription and pharmacy fulfillment integration', apiEndpoint: 'https://api.pharmadirect.com/v1' },
];

export const weeklyCollectionData = [
  { day: 'Mon', amount: 1850 },
  { day: 'Tue', amount: 3200 },
  { day: 'Wed', amount: 2400 },
  { day: 'Thu', amount: 4100 },
  { day: 'Fri', amount: 3650 },
  { day: 'Sat', amount: 1200 },
  { day: 'Sun', amount: 0 },
];

export const monthlyRevenueData = [
  { month: 'Apr', amount: 18500 },
  { month: 'May', amount: 22300 },
  { month: 'Jun', amount: 19800 },
  { month: 'Jul', amount: 25600 },
  { month: 'Aug', amount: 28900 },
  { month: 'Sep', amount: 16250 },
];

export const paymentPlans: PaymentPlan[] = [
  {
    id: 'pp1',
    patientId: 'p3',
    patientName: 'Robert Kim',
    patientAvatar: 'https://i.pravatar.cc/150?img=15',
    treatmentName: 'Cardiac Catheterization',
    doctorName: 'Dr. Sarah Mitchell',
    totalAmount: 3500,
    paidAmount: 1750,
    installmentCount: 5,
    frequency: 'Monthly',
    status: 'Active',
    createdAt: '2026-08-20',
    installments: [
      { id: 'in1', amount: 700, dueDate: '2026-08-20', paidDate: '2026-08-20', status: 'Paid', method: 'Insurance' },
      { id: 'in2', amount: 700, dueDate: '2026-09-20', paidDate: '2026-09-01', status: 'Paid', method: 'Card' },
      { id: 'in3', amount: 700, dueDate: '2026-10-20', paidDate: null, status: 'Pending', method: null },
      { id: 'in4', amount: 700, dueDate: '2026-11-20', paidDate: null, status: 'Pending', method: null },
      { id: 'in5', amount: 700, dueDate: '2026-12-20', paidDate: null, status: 'Pending', method: null },
    ],
  },
  {
    id: 'pp2',
    patientId: 'p5',
    patientName: 'David Thompson',
    patientAvatar: 'https://i.pravatar.cc/150?img=13',
    treatmentName: 'Orthopedic Surgery (Minor)',
    doctorName: 'Dr. Priya Sharma',
    totalAmount: 5000,
    paidAmount: 1000,
    installmentCount: 5,
    frequency: 'Bi-weekly',
    status: 'Overdue',
    createdAt: '2026-08-01',
    installments: [
      { id: 'in6', amount: 1000, dueDate: '2026-08-01', paidDate: '2026-08-01', status: 'Paid', method: 'Cash' },
      { id: 'in7', amount: 1000, dueDate: '2026-08-15', paidDate: null, status: 'Overdue', method: null },
      { id: 'in8', amount: 1000, dueDate: '2026-08-29', paidDate: null, status: 'Overdue', method: null },
      { id: 'in9', amount: 1000, dueDate: '2026-09-12', paidDate: null, status: 'Pending', method: null },
      { id: 'in10', amount: 1000, dueDate: '2026-09-26', paidDate: null, status: 'Pending', method: null },
    ],
  },
  {
    id: 'pp3',
    patientId: 'p7',
    patientName: 'William Foster',
    patientAvatar: 'https://i.pravatar.cc/150?img=17',
    treatmentName: 'Holter Monitor + Analysis',
    doctorName: 'Dr. Sarah Mitchell',
    totalAmount: 650,
    paidAmount: 650,
    installmentCount: 3,
    frequency: 'Weekly',
    status: 'Completed',
    createdAt: '2026-08-01',
    installments: [
      { id: 'in11', amount: 250, dueDate: '2026-08-01', paidDate: '2026-08-01', status: 'Paid', method: 'Card' },
      { id: 'in12', amount: 200, dueDate: '2026-08-08', paidDate: '2026-08-08', status: 'Paid', method: 'Card' },
      { id: 'in13', amount: 200, dueDate: '2026-08-15', paidDate: '2026-08-15', status: 'Paid', method: 'Bank Transfer' },
    ],
  },
  {
    id: 'pp4',
    patientId: 'p1',
    patientName: 'John Anderson',
    patientAvatar: 'https://i.pravatar.cc/150?img=11',
    treatmentName: 'Comprehensive Cardiac Workup',
    doctorName: 'Dr. Sarah Mitchell',
    totalAmount: 1800,
    paidAmount: 600,
    installmentCount: 3,
    frequency: 'Monthly',
    status: 'Active',
    createdAt: '2026-08-28',
    installments: [
      { id: 'in14', amount: 600, dueDate: '2026-08-28', paidDate: '2026-08-28', status: 'Paid', method: 'Card' },
      { id: 'in15', amount: 600, dueDate: '2026-09-28', paidDate: null, status: 'Pending', method: null },
      { id: 'in16', amount: 600, dueDate: '2026-10-28', paidDate: null, status: 'Pending', method: null },
    ],
  },
  {
    id: 'pp5',
    patientId: 'p4',
    patientName: 'Jennifer Walsh',
    patientAvatar: 'https://i.pravatar.cc/150?img=24',
    treatmentName: 'Dental Implant Procedure',
    doctorName: 'Dr. James Chen',
    totalAmount: 4200,
    paidAmount: 1400,
    installmentCount: 6,
    frequency: 'Monthly',
    status: 'Active',
    createdAt: '2026-08-10',
    installments: [
      { id: 'in17', amount: 700, dueDate: '2026-08-10', paidDate: '2026-08-10', status: 'Paid', method: 'Card' },
      { id: 'in18', amount: 700, dueDate: '2026-08-25', paidDate: '2026-08-25', status: 'Paid', method: 'Card' },
      { id: 'in19', amount: 700, dueDate: '2026-09-25', paidDate: null, status: 'Pending', method: null },
      { id: 'in20', amount: 700, dueDate: '2026-10-25', paidDate: null, status: 'Pending', method: null },
      { id: 'in21', amount: 700, dueDate: '2026-11-25', paidDate: null, status: 'Pending', method: null },
      { id: 'in22', amount: 700, dueDate: '2026-12-25', paidDate: null, status: 'Pending', method: null },
    ],
  },
];

export const paymentRecords: PaymentRecord[] = [
  { id: 'pr1', patientId: 'p3', patientName: 'Robert Kim', patientAvatar: 'https://i.pravatar.cc/150?img=15', amount: 700, date: '2026-09-01', method: 'Card', description: 'Installment 2/5 — Cardiac Catheterization', planId: 'pp1', doctorName: 'Dr. Sarah Mitchell' },
  { id: 'pr2', patientId: 'p7', patientName: 'William Foster', patientAvatar: 'https://i.pravatar.cc/150?img=17', amount: 200, date: '2026-08-15', method: 'Bank Transfer', description: 'Installment 3/3 — Holter Monitor', planId: 'pp3', doctorName: 'Dr. Sarah Mitchell' },
  { id: 'pr3', patientId: 'p1', patientName: 'John Anderson', patientAvatar: 'https://i.pravatar.cc/150?img=11', amount: 600, date: '2026-08-28', method: 'Card', description: 'Installment 1/3 — Cardiac Workup', planId: 'pp4', doctorName: 'Dr. Sarah Mitchell' },
  { id: 'pr4', patientId: 'p4', patientName: 'Jennifer Walsh', patientAvatar: 'https://i.pravatar.cc/150?img=24', amount: 700, date: '2026-08-25', method: 'Card', description: 'Installment 2/6 — Dental Implant', planId: 'pp5', doctorName: 'Dr. James Chen' },
  { id: 'pr5', patientId: 'p2', patientName: 'Maria Garcia', patientAvatar: 'https://i.pravatar.cc/150?img=23', amount: 320, date: '2026-08-25', method: 'Cash', description: 'Annual check-up (full payment)', planId: null, doctorName: 'Dr. Sarah Mitchell' },
  { id: 'pr6', patientId: 'p5', patientName: 'David Thompson', patientAvatar: 'https://i.pravatar.cc/150?img=13', amount: 1000, date: '2026-08-01', method: 'Cash', description: 'Installment 1/5 — Orthopedic Surgery', planId: 'pp2', doctorName: 'Dr. Priya Sharma' },
];

export const currentPatient = patients[0];
