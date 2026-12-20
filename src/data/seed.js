// Seeded mock users: 2 admins (professors) and 5 students
export const USERS = [
  { id: 'a1', name: 'Prof. Meera Iyer', role: 'admin' },
  { id: 'a2', name: 'Prof. Arjun Rao', role: 'admin' },
  { id: 's1', name: 'Anita', role: 'student' },
  { id: 's2', name: 'Bala', role: 'student' },
  { id: 's3', name: 'Charan', role: 'student' },
  { id: 's4', name: 'Divya', role: 'student' },
  { id: 's5', name: 'Elan', role: 'student' },
];
const ALL = ['s1', 's2', 's3', 's4', 's5'];

export const ASSIGNMENTS = [
  { id: 'as1', title: 'React Basics Quiz', description: 'Build a small counter app using useState.', dueDate: '2026-12-15', driveLink: 'https://drive.google.com/', createdBy: 'a1', assignedTo: ALL },
  { id: 'as2', title: 'Tailwind Landing Page', description: 'Create a responsive landing page using Tailwind CSS.', dueDate: '2027-01-10', driveLink: 'https://drive.google.com/', createdBy: 'a1', assignedTo: ['s1', 's2', 's3'] },
  { id: 'as3', title: 'JavaScript Array Problems', description: 'Solve 10 problems on map, filter and reduce.', dueDate: '2027-01-20', driveLink: 'https://drive.google.com/', createdBy: 'a1', assignedTo: ALL },
  { id: 'as4', title: 'REST API Report', description: 'Write a 2-page report on REST API design.', dueDate: '2026-12-18', driveLink: 'https://drive.google.com/', createdBy: 'a2', assignedTo: ALL },
  { id: 'as5', title: 'Git Workflow Task', description: 'Create a repo with 5+ meaningful commits.', dueDate: '2027-01-05', driveLink: 'https://drive.google.com/', createdBy: 'a2', assignedTo: ['s1', 's4', 's5'] },
];
// A submission is stored as "assignmentId:studentId"
export const SUBMISSIONS = ['as1:s1', 'as1:s2', 'as4:s1', 'as3:s3'];
