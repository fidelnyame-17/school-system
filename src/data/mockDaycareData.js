// Local preview records. This file is the sole source for sample people, billing,
// supplies, alerts, and the initial attendance state. No data leaves the browser.
const defaultHealth = () => ({
  allergies: [],
  medications: 'None recorded',
  immunizationStatus: 'Up to date',
  notes: 'No additional notes.',
})

function student(id, name, ageLabel, classroom, checkInTime, guardianName, guardianPhone, emergencyContact, health = {}) {
  return {
    id, name, ageLabel, classroom,
    checkedIn: Boolean(checkInTime), checkInTime,
    guardianName, guardianPhone, emergencyContact,
    health: { ...defaultHealth(), ...health },
  }
}

export const classroomConfig = [
  { id: 'baby', name: 'Baby Room', ageRange: '0–18 mos' },
  { id: 'toddlers', name: 'Toddlers', ageRange: '18–24 mos' },
  { id: 'preschoolers', name: 'Preschoolers', ageRange: '2–3 years' },
]

export const navTabs = [
  { id: 'today', label: 'Today' },
  { id: 'children', label: 'Children' },
  { id: 'fees', label: 'Fees' },
  { id: 'more', label: 'More' },
]

export const isLowStock = (item) => Boolean(item.flaggedLow) || item.quantity < item.minThreshold

export const mockDaycareData = {
  attendanceRecorded: true,
  attendanceUpdatedAt: '9:15 AM',
  students: [
    student('s01', 'Ama Owusu', '11 mos', 'Baby Room', '8:04 AM', 'Akosua Owusu', '555-0101', 'Kofi Owusu · 555-0102'),
    student('s02', 'Kwame Mensah', '14 mos', 'Baby Room', '8:19 AM', 'Adwoa Mensah', '555-0103', 'Kojo Mensah · 555-0104', { allergies: ['Peanuts'], notes: 'Epinephrine plan on file.' }),
    student('s03', 'Efua Boateng', '8 mos', 'Baby Room', '8:36 AM', 'Abena Boateng', '555-0105', 'Kwesi Boateng · 555-0106'),
    student('s04', 'Kofi Asante', '16 mos', 'Baby Room', null, 'Yaa Asante', '555-0107', 'Nana Asante · 555-0108'),
    student('s05', 'Esi Ofori', '10 mos', 'Baby Room', '9:02 AM', 'Ama Ofori', '555-0109', 'Kwaku Ofori · 555-0110', { immunizationStatus: 'Due soon' }),
    student('s06', 'Kojo Agyeman', '20 mos', 'Toddlers', '8:12 AM', 'Afia Agyeman', '555-0111', 'Yaw Agyeman · 555-0112'),
    student('s07', 'Akosua Appiah', '19 mos', 'Toddlers', '8:31 AM', 'Adwoa Appiah', '555-0113', 'Kwabena Appiah · 555-0114'),
    student('s08', 'Yaw Addo', '22 mos', 'Toddlers', null, 'Mansa Addo', '555-0115', 'Kofi Addo · 555-0116'),
    student('s09', 'Abena Tetteh', '21 mos', 'Toddlers', '8:47 AM', 'Naa Tetteh', '555-0117', 'Nii Tetteh · 555-0118', { allergies: ['Dairy'], medications: 'Daily antihistamine', notes: 'Confirm food labels before snacks.' }),
    student('s10', 'Kwaku Adjei', '23 mos', 'Toddlers', '9:07 AM', 'Esi Adjei', '555-0119', 'Kojo Adjei · 555-0120'),
    student('s11', 'Naa Quartey', '2 years', 'Preschoolers', '8:08 AM', 'Nii Quartey', '555-0121', 'Ama Quartey · 555-0122'),
    student('s12', 'Kwesi Osei', '3 years', 'Preschoolers', '8:25 AM', 'Akosua Osei', '555-0123', 'Kofi Osei · 555-0124'),
    student('s13', 'Afia Boadu', '2 years', 'Preschoolers', null, 'Mabel Boadu', '555-0125', 'Yaw Boadu · 555-0126'),
    student('s14', 'Sena Dzidzornu', '3 years', 'Preschoolers', '8:52 AM', 'Eyram Dzidzornu', '555-0127', 'Mawuli Dzidzornu · 555-0128'),
    student('s15', 'Amina Sulemana', '2 years', 'Preschoolers', '9:11 AM', 'Fati Sulemana', '555-0129', 'Ibrahim Sulemana · 555-0130'),
  ],
  admissions: [
    { id: 'a01', childName: 'Adwoa Nyarko', ageLabel: '18 mos', ageGroup: 'Toddlers', parentName: 'Akua Nyarko', guardianPhone: '555-0131', submittedDate: 'Dec 12', notes: 'Requested a January start.', status: 'pending' },
    { id: 'a02', childName: 'Selasi Agbeko', ageLabel: '2 years', ageGroup: 'Preschoolers', parentName: 'Kafui Agbeko', guardianPhone: '555-0132', submittedDate: 'Dec 13', notes: 'Morning schedule preferred.', status: 'pending' },
  ],
  invoices: [
    { id: 'i01', childName: 'Ama Owusu', classroom: 'Baby Room', termLabel: 'December tuition', amount: 850, dueDate: 'Dec 05', status: 'Overdue' },
    { id: 'i02', childName: 'Kwame Mensah', classroom: 'Baby Room', termLabel: 'December tuition', amount: 850, dueDate: 'Dec 05', status: 'Overdue' },
    { id: 'i03', childName: 'Abena Tetteh', classroom: 'Toddlers', termLabel: 'December tuition', amount: 720, dueDate: 'Dec 08', status: 'Overdue' },
    { id: 'i04', childName: 'Kojo Agyeman', classroom: 'Toddlers', termLabel: 'January tuition', amount: 720, dueDate: 'Jan 05', status: 'Due' },
    { id: 'i05', childName: 'Naa Quartey', classroom: 'Preschoolers', termLabel: 'January tuition', amount: 680, dueDate: 'Jan 05', status: 'Due' },
    { id: 'i06', childName: 'Sena Dzidzornu', classroom: 'Preschoolers', termLabel: 'December tuition', amount: 680, dueDate: 'Dec 05', status: 'Paid' },
    { id: 'i07', childName: 'Amina Sulemana', classroom: 'Preschoolers', termLabel: 'December tuition', amount: 680, dueDate: 'Dec 05', status: 'Paid' },
  ],
  inventory: [
    { id: 'p01', itemName: 'Diapers', category: 'Baby Room', quantity: 4, unit: 'packs', minThreshold: 6, flaggedLow: false },
    { id: 'p02', itemName: 'Wipes', category: 'Baby Room', quantity: 14, unit: 'packs', minThreshold: 8, flaggedLow: false },
    { id: 'p03', itemName: 'Paint paper', category: 'Preschoolers', quantity: 22, unit: 'pads', minThreshold: 10, flaggedLow: false },
    { id: 'p04', itemName: 'Hand soap', category: 'Shared', quantity: 16, unit: 'bottles', minThreshold: 8, flaggedLow: false },
    { id: 'p05', itemName: 'Snack cups', category: 'Toddlers', quantity: 19, unit: 'packs', minThreshold: 10, flaggedLow: false },
    { id: 'p06', itemName: 'Tissues', category: 'Shared', quantity: 12, unit: 'boxes', minThreshold: 6, flaggedLow: false },
  ],
  staff: [
    { id: 't01', name: 'Akua Bediako', role: 'Lead educator', assignedRoom: 'Baby Room', shift: '7:30 AM–3:30 PM', status: 'On shift' },
    { id: 't02', name: 'Kofi Danso', role: 'Educator', assignedRoom: 'Baby Room', shift: '8:00 AM–4:00 PM', status: 'On shift' },
    { id: 't03', name: 'Eyram Akoto', role: 'Lead educator', assignedRoom: 'Toddlers', shift: '8:00 AM–4:00 PM', status: 'On shift' },
    { id: 't04', name: 'Naa Dedei Lartey', role: 'Lead educator', assignedRoom: 'Preschoolers', shift: '8:30 AM–4:30 PM', status: 'On shift' },
    { id: 't05', name: 'Fati Mohammed', role: 'Support educator', assignedRoom: 'Shared', shift: '10:00 AM–6:00 PM', status: 'Off duty' },
  ],
  notifications: [
    { id: 'n01', title: 'Winter clothing reminder', audience: 'All Parents', timestamp: 'Today · 8:15 AM', read: false },
    { id: 'n02', title: 'Room supply review', audience: 'Staff Only', timestamp: 'Yesterday · 3:30 PM', read: true },
    { id: 'n03', title: 'Upcoming holiday hours', audience: 'All Parents', timestamp: 'Dec 12 · 10:00 AM', read: true },
    { id: 'n04', title: 'Staff meeting notes', audience: 'Staff Only', timestamp: 'Dec 11 · 4:00 PM', read: true },
    { id: 'n05', title: 'January enrollment update', audience: 'All Parents', timestamp: 'Dec 10 · 9:00 AM', read: true },
  ],
}
