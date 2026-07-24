export type Role = "public" | "student" | "teacher" | "parent" | "admin";

export interface SchoolInfo {
  name: string;
  bnName: string;
  established: number;
  code: string;
  eiin: string;
  address: string;
  email: string;
  phone: string;
  principalName: string;
  headTeacherName: string;
  stats: {
    totalStudents: number;
    maleStudents: number;
    femaleStudents: number;
    totalTeachers: number;
    maleTeachers: number;
    femaleTeachers: number;
    officeStaff: number;
    computerLab: number;
    scienceLabs: number;
    libraryBooks: number;
    classrooms: number;
    smartClassrooms: number;
    cctvCameras: number;
    passRate: number;
  };
}

export interface Student {
  id: string; // e.g., BHS-2026-601
  roll: number;
  name: string;
  bnName?: string;
  username?: string; // 6-char username (1 uppercase, 1 lowercase)
  password?: string; // Secure password
  class: string; // Class Six, Class Seven, Class Eight, Class Nine, Class Ten
  section: string; // A, B, C
  group?: "Science" | "Business Studies" | "Humanities" | "General";
  gender: "Male" | "Female";
  guardianName: string;
  phone: string;
  attendancePct: number;
  gpa: number;
  feesDue: number;
  status: "Active" | "Graduated" | "Transferred";
  photoUrl: string;
}

export interface Teacher {
  id: string; // TCH-101
  name: string;
  designation: string; // Head Teacher, Assistant Head Teacher, Senior Teacher, Assistant Teacher
  department: "Science" | "Business Studies" | "Humanities" | "General" | "ICT";
  phone: string;
  email: string;
  subjects: string[];
  gender: "Male" | "Female";
  photoUrl: string;
  qualification: string;
  joiningYear: number;
}

export interface Notice {
  id: string;
  title: string;
  bnTitle?: string;
  category: "Academic" | "Exam" | "Admission" | "Event" | "Holiday" | "General";
  date: string;
  content: string;
  pinned: boolean;
  audience: "All" | "Students" | "Teachers" | "Parents";
  attachmentName?: string;
}

export interface RoutinePeriod {
  id: string;
  class: string; // Class Six ... Class Ten
  section: string;
  day: "Sunday" | "Monday" | "Tuesday" | "Wednesday" | "Thursday";
  periodNumber: number; // 1 to 6
  time: string; // "10:00 AM - 10:45 AM"
  subject: string;
  teacherName: string;
  room: string;
}

export interface StudentResult {
  id: string;
  studentId: string;
  studentName: string;
  class: string;
  examType: "First Term" | "Half Yearly" | "Final Examination" | "Test Examination";
  year: number;
  subjects: {
    name: string;
    fullMarks: number;
    obtainedMarks: number;
    highestMarks: number;
    grade: string;
    point: number;
  }[];
  totalMarks: number;
  gpa: number;
  grade: string;
  meritPosition: number;
  status: "Passed" | "Failed";
}

export interface AdmissionApplication {
  id: string;
  username?: string;
  collegeName?: string;
  studentName: string;
  fatherName: string;
  motherName: string;
  appliedClass: string;
  group?: string;
  gender: "Male" | "Female";
  birthDate: string;
  phone: string;
  address: string;
  previousSchool?: string;
  documents: {
    birthCertificateName?: string;
    photoName?: string;
    guardianNidName?: string;
    transferCertificateName?: string;
    marksheetName?: string;
  };
  submittedAt: string;
  status: "Pending" | "Approved" | "Rejected";
  adminComment?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: "Campus" | "Academic" | "Sports" | "Cultural" | "Science Fair";
  type: "image" | "video";
  url: string;
  date: string;
}

export interface FeeRecord {
  id: string;
  studentId: string;
  studentName: string;
  class: string;
  feeType: "Tuition Fee" | "Exam Fee" | "Session Fee" | "Lab Fee" | "Library Fee";
  amount: number;
  dueDate: string;
  status: "Paid" | "Unpaid" | "Partial";
  paidDate?: string;
}

export interface LibraryBook {
  id: string;
  title: string;
  author: string;
  category: string;
  isbn: string;
  totalCopies: number;
  availableCopies: number;
}

export interface VisitorStats {
  today: number;
  yesterday: number;
  weekly: number;
  monthly: number;
  total: number;
  liveNow: number;
  deviceBreakdown: { mobile: number; desktop: number; tablet: number };
}

export interface CanteenMenuItem {
  id: string;
  itemName: string;
  category: "Breakfast" | "Lunch" | "Snack" | "Beverage";
  price: number;
  available: boolean;
}

export interface CanteenVendor {
  id: string;
  restaurantName: string;
  bnRestaurantName: string;
  ownerName: string;
  phone: string;
  licenseNo: string;
  hygieneRating: string;
  contractExpiry: string;
  status: "Active" | "Pending Approval" | "Suspended";
  dailyMenu: CanteenMenuItem[];
}

export interface FiberNetworkConfig {
  ispProvider: string;
  bandwidthMbps: number;
  connectionType: string;
  ipAddress: string;
  monthlyBill: number;
  paymentStatus: "Paid" | "Pending";
  nodes: {
    name: string;
    location: string;
    connectedDevices: number;
    status: "Online" | "Offline" | "Degraded";
  }[];
}
