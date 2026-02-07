import { Activity, CheckCircle, TrendingUp, Users } from 'lucide-react';

export default function Dashboard({
  medications,
  weeklyData,
  overallAdherence,
  currentStreak,
  isCaregiver,
}) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Adherence Rate</p>
              <p className="text-3xl font-bold text-blue-600">{overallAdherence}%</p>
            </div>
            <TrendingUp className="w-12 h-12 text-blue-600" />
          </div>
          <div className="mt-4 bg-gray-200 rounded-full h-2">
            <div
              className="bg-blue-600 h-2 rounded-full transition-all"
              style={{ width: `${overallAdherence}%` }}
            />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Current Streak</p>
              <p className="text-3xl font-bold text-green-600">{currentStreak} days</p>
            </div>
            <CheckCircle className="w-12 h-12 text-green-600" />
          </div>
          <p className="mt-4 text-sm text-gray-600">Keep it up! You're doing great!</p>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Today's Progress</p>
              <p className="text-3xl font-bold text-blue-600">
                {medications.filter((m) => m.taken).length}/{medications.length}
              </p>
            </div>
            <Activity className="w-12 h-12 text-blue-600" />
          </div>
          <p className="mt-4 text-sm text-gray-600">medications taken</p>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Weekly Overview</h2>
        <div className="grid grid-cols-7 gap-2">
          {weeklyData.map((day, idx) => (
            <div key={idx} className="text-center">
              <p className="text-sm font-medium text-gray-600 mb-2">{day.day}</p>
              <div
                className={`aspect-square rounded-lg flex items-center justify-center ${
                  day.percentage === 100
                    ? 'bg-green-100 text-green-700'
                    : day.percentage >= 75
                      ? 'bg-yellow-100 text-yellow-700'
                      : 'bg-red-100 text-red-700'
                }`}
              >
                <p className="font-bold">{day.percentage}%</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {isCaregiver && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h2 className="text-xl font-bold text-blue-800 mb-4 flex items-center gap-2">
            <Users className="w-6 h-6" />
            Caregiver Dashboard
          </h2>
          <div className="space-y-3">
            <p className="text-gray-700">
              <strong>Patient:</strong> Sarah Johnson
            </p>
            <p className="text-gray-700">
              <strong>Last Check-in:</strong> Today at 8:15 AM
            </p>
            <p className="text-gray-700">
              <strong>Alerts:</strong> No missed medications today ✓
            </p>
            <div className="mt-4 p-4 bg-white rounded border">
              <p className="font-medium text-gray-800 mb-2">Recent Activity:</p>
              <ul className="text-sm space-y-1 text-gray-600">
                <li>✓ Metformin 500mg taken at 8:00 AM</li>
                <li>✓ Lisinopril 10mg taken at 8:05 AM</li>
                <li>✓ Aspirin 81mg taken at 8:10 AM</li>
                <li>⏰ Atorvastatin 20mg due at 8:00 PM</li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

