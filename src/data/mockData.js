export const patients = [
  { id: 1, name: '田中 花子', age: 78, status: '安定', careLevel: '要介護2', lastVisit: '2026-05-01', doctor: '佐藤 医師' },
  { id: 2, name: '鈴木 太郎', age: 82, status: '要注意', careLevel: '要介護3', lastVisit: '2026-05-02', doctor: '山田 医師' },
  { id: 3, name: '高橋 三郎', age: 71, status: '安定', careLevel: '要支援1', lastVisit: '2026-04-28', doctor: '佐藤 医師' },
  { id: 4, name: '伊藤 幸子', age: 88, status: '緊急', careLevel: '要介護5', lastVisit: '2026-05-03', doctor: '山田 医師' },
  { id: 5, name: '渡辺 良子', age: 75, status: '安定', careLevel: '要介護1', lastVisit: '2026-04-30', doctor: '田村 医師' },
  { id: 6, name: '中村 健一', age: 69, status: '安定', careLevel: '要支援2', lastVisit: '2026-04-25', doctor: '佐藤 医師' },
  { id: 7, name: '小林 節子', age: 85, status: '要注意', careLevel: '要介護4', lastVisit: '2026-05-01', doctor: '田村 医師' },
  { id: 8, name: '加藤 秀雄', age: 77, status: '安定', careLevel: '要介護2', lastVisit: '2026-04-29', doctor: '山田 医師' },
  { id: 9, name: '吉田 明美', age: 90, status: '要注意', careLevel: '要介護3', lastVisit: '2026-05-02', doctor: '佐藤 医師' },
  { id: 10, name: '山口 茂', age: 73, status: '安定', careLevel: '要支援1', lastVisit: '2026-04-27', doctor: '田村 医師' },
];

export const appointments = [
  { id: 1, patientName: '田中 花子', time: '09:00', date: '2026-05-04', type: '定期診察', doctor: '佐藤 医師', status: '確定' },
  { id: 2, patientName: '鈴木 太郎', time: '09:30', date: '2026-05-04', type: 'リハビリ', doctor: '山田 医師', status: '確定' },
  { id: 3, patientName: '高橋 三郎', time: '10:00', date: '2026-05-04', type: '定期診察', doctor: '佐藤 医師', status: '確定' },
  { id: 4, patientName: '伊藤 幸子', time: '10:30', date: '2026-05-04', type: '緊急診察', doctor: '山田 医師', status: '確定' },
  { id: 5, patientName: '渡辺 良子', time: '11:00', date: '2026-05-04', type: '定期診察', doctor: '田村 医師', status: '確定' },
  { id: 6, patientName: '中村 健一', time: '14:00', date: '2026-05-04', type: '栄養相談', doctor: '佐藤 医師', status: '確定' },
  { id: 7, patientName: '小林 節子', time: '14:30', date: '2026-05-04', type: 'リハビリ', doctor: '田村 医師', status: '確定' },
  { id: 8, patientName: '加藤 秀雄', time: '15:00', date: '2026-05-05', type: '定期診察', doctor: '山田 医師', status: '確定' },
  { id: 9, patientName: '吉田 明美', time: '09:00', date: '2026-05-05', type: 'リハビリ', doctor: '佐藤 医師', status: '確定' },
  { id: 10, patientName: '山口 茂', time: '10:00', date: '2026-05-05', type: '定期診察', doctor: '田村 医師', status: '保留' },
  { id: 11, patientName: '田中 花子', time: '11:00', date: '2026-05-06', type: '栄養相談', doctor: '佐藤 医師', status: '確定' },
  { id: 12, patientName: '鈴木 太郎', time: '14:00', date: '2026-05-06', type: '定期診察', doctor: '山田 医師', status: '保留' },
  { id: 13, patientName: '高橋 三郎', time: '09:30', date: '2026-05-07', type: 'リハビリ', doctor: '田村 医師', status: '確定' },
  { id: 14, patientName: '伊藤 幸子', time: '10:30', date: '2026-05-07', type: '定期診察', doctor: '山田 医師', status: '確定' },
  { id: 15, patientName: '渡辺 良子', time: '15:00', date: '2026-05-07', type: '栄養相談', doctor: '佐藤 医師', status: '保留' },
];

export const weeklyData = [
  { day: '月', appointments: 8 },
  { day: '火', appointments: 12 },
  { day: '水', appointments: 10 },
  { day: '木', appointments: 15 },
  { day: '金', appointments: 9 },
  { day: '土', appointments: 5 },
  { day: '日', appointments: 3 },
];

export const monthlyTrend = [
  { month: '12月', patients: 38, newPatients: 3 },
  { month: '1月', patients: 40, newPatients: 4 },
  { month: '2月', patients: 39, newPatients: 2 },
  { month: '3月', patients: 41, newPatients: 5 },
  { month: '4月', patients: 43, newPatients: 4 },
  { month: '5月', patients: 42, newPatients: 3 },
];

export const careDistribution = [
  { name: '要支援1', value: 8, color: '#93c5fd' },
  { name: '要支援2', value: 7, color: '#60a5fa' },
  { name: '要介護1', value: 9, color: '#3b82f6' },
  { name: '要介護2', value: 8, color: '#2563eb' },
  { name: '要介護3', value: 5, color: '#1d4ed8' },
  { name: '要介護4', value: 3, color: '#1e40af' },
  { name: '要介護5', value: 2, color: '#1e3a8a' },
];

export const stats = {
  totalPatients: 42,
  todayAppointments: 7,
  activeStaff: 5,
  pendingReports: 12,
};
