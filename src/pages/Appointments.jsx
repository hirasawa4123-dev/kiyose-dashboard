import AppointmentList from '../components/appointments/AppointmentList';

export default function Appointments() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-500">2026年5月の予約スケジュール</p>
        <button className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors">
          + 予約追加
        </button>
      </div>
      <AppointmentList />
    </div>
  );
}
