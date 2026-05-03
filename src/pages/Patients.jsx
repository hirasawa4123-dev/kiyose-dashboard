import PatientTable from '../components/patients/PatientTable';

export default function Patients() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-500">登録患者の一覧・状態管理</p>
        <button className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors">
          + 新規患者登録
        </button>
      </div>
      <PatientTable />
    </div>
  );
}
