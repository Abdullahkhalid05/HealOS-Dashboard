export type  Role = "doctor" | "nurse"

export interface Doctor {
  id: number
  name: string
  password: string
  specialization: string
  stats: {
    patientsToday: number
    surgeriesScheduled: number
    pendingReports: number
    revenue: string
  }
  schedule: {
    time: string
    patient: string
    room: string
    type: string
  }[]
  recentNotes: {
    patient: string
    note: string
    time: string
  }[]
}

export interface Nurse {
  id: number
  name: string
  password: string
  ward: string
  stats: {
    patientsAssigned: number
    tasksCompleted: number
    pendingTasks: number
    alerts: number
  }
  tasks: {
    id: number
    task: string
    done: boolean
    priority: string
  }[]
  alerts: {
    patient: string
    message: string
    time: string
  }[]
}

export const doctors: Doctor[] = [
  {
    id: 1,
    name: "Dr. Ahmed Khan",
    password: "ahmed123",
    specialization: "Cardiology",
    stats: { patientsToday: 24, surgeriesScheduled: 3, pendingReports: 7, revenue: "$12,400" },
    schedule: [
      { time: "09:00 AM", patient: "Sara Ali", room: "Room 101", type: "Checkup" },
      { time: "10:30 AM", patient: "John Smith", room: "Room 203", type: "Surgery" },
      { time: "12:00 PM", patient: "Maria Khan", room: "Room 105", type: "Follow-up" },
    ],
    recentNotes: [
      { patient: "Sara Ali", note: "Blood pressure stable, continue medication", time: "Yesterday" },
      { patient: "John Smith", note: "Pre-surgery evaluation complete", time: "2 days ago" },
    ]
  },
  {
    id: 2,
    name: "Dr. Sarah Malik",
    password: "sarah123",
    specialization: "Neurology",
    stats: { patientsToday: 18, surgeriesScheduled: 1, pendingReports: 4, revenue: "$9,800" },
    schedule: [
      { time: "08:00 AM", patient: "Ali Hassan", room: "Room 301", type: "Consultation" },
      { time: "11:00 AM", patient: "Zara Ahmed", room: "Room 302", type: "Surgery" },
      { time: "03:00 PM", patient: "Omar Farooq", room: "Room 303", type: "Checkup" },
    ],
    recentNotes: [
      { patient: "Ali Hassan", note: "MRI results reviewed, no abnormalities", time: "Today" },
      { patient: "Zara Ahmed", note: "Post surgery recovery on track", time: "Yesterday" },
    ]
  },
  {
    id: 3,
    name: "Dr. Omar Farooq",
    password: "omar123",
    specialization: "Orthopedics",
    stats: { patientsToday: 30, surgeriesScheduled: 5, pendingReports: 2, revenue: "$15,600" },
    schedule: [
      { time: "09:30 AM", patient: "Bilal Sheikh", room: "Room 401", type: "Surgery" },
      { time: "01:00 PM", patient: "Hina Baig", room: "Room 402", type: "Follow-up" },
      { time: "04:30 PM", patient: "Kamran Ali", room: "Room 403", type: "Checkup" },
    ],
    recentNotes: [
      { patient: "Bilal Sheikh", note: "Knee replacement successful", time: "Today" },
      { patient: "Hina Baig", note: "Physiotherapy recommended", time: "2 days ago" },
    ]
  }
]

export const nurses: Nurse[] = [
  {
    id: 1,
    name: "Ayesha Tariq",
    password: "ayesha123",
    ward: "Cardiology Ward B",
    stats: { patientsAssigned: 8, tasksCompleted: 12, pendingTasks: 5, alerts: 2 },
    tasks: [
      { id: 1, task: "Administer medication to Room 101", done: false, priority: "High" },
      { id: 2, task: "Check vitals for Room 203", done: false, priority: "High" },
      { id: 3, task: "Update patient chart for Room 105", done: true, priority: "Medium" },
    ],
    alerts: [
      { patient: "Ahmed Raza", message: "Blood pressure reading abnormal", time: "10 min ago" },
      { patient: "Fatima Malik", message: "Medication due in 30 minutes", time: "Just now" },
    ]
  },
  {
    id: 2,
    name: "Sana Rehman",
    password: "sana123",
    ward: "Neurology Ward A",
    stats: { patientsAssigned: 6, tasksCompleted: 8, pendingTasks: 3, alerts: 1 },
    tasks: [
      { id: 1, task: "Prepare Room 301 for patient", done: true, priority: "High" },
      { id: 2, task: "Submit medication report", done: false, priority: "Medium" },
      { id: 3, task: "Check IV drip for Room 302", done: false, priority: "High" },
    ],
    alerts: [
      { patient: "Zara Ahmed", message: "Patient requesting pain medication", time: "5 min ago" },
    ]
  },
  {
    id: 3,
    name: "Mariam Iqbal",
    password: "mariam123",
    ward: "Orthopedics Ward C",
    stats: { patientsAssigned: 10, tasksCompleted: 15, pendingTasks: 4, alerts: 3 },
    tasks: [
      { id: 1, task: "Assist physiotherapy session Room 401", done: false, priority: "High" },
      { id: 2, task: "Change dressing Room 402", done: true, priority: "Medium" },
      { id: 3, task: "Monitor post-op patient Room 403", done: false, priority: "High" },
    ],
    alerts: [
      { patient: "Bilal Sheikh", message: "Elevated temperature detected", time: "2 min ago" },
      { patient: "Kamran Ali", message: "Physiotherapy session in 15 minutes", time: "Just now" },
    ]
  }
]
 
export interface LoginForm{
    userName : string
    password : string 
    role : Role
}