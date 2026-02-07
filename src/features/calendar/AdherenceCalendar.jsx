import { Calendar, CheckCircle, XCircle } from 'lucide-react';

export default function AdherenceCalendar({ weeklyData }) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
        <Calendar className="w-6 h-6" />
        Weekly Adherence Calendar
      </h2>

      <div className="space-y-4">
        {weeklyData.map((day, idx) => (
          <div key={idx} className="border rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-bold text-lg text-gray-800">{day.day}</h3>
                <p className="text-sm text-gray-600">
                  {day.taken} of {day.total} medications taken
                </p>
              </div>
              <div className="flex items-center gap-3">
                <div className="text-right">
                  <p
                    className={`text-2xl font-bold ${
                      day.percentage === 100
                        ? 'text-green-600'
                        : day.percentage >= 75
                          ? 'text-yellow-600'
                          : 'text-red-600'
                    }`}
                  >
                    {day.percentage}%
                  </p>
                </div>
                {day.percentage === 100 ? (
                  <CheckCircle className="w-8 h-8 text-green-600" />
                ) : (
                  <XCircle className="w-8 h-8 text-yellow-600" />
                )}
              </div>
            </div>
            <div className="mt-3 bg-gray-200 rounded-full h-3">
              <div
                className={`h-3 rounded-full transition-all ${
                  day.percentage === 100
                    ? 'bg-green-500'
                    : day.percentage >= 75
                      ? 'bg-yellow-500'
                      : 'bg-red-500'
                }`}
                style={{ width: `${day.percentage}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

