import { Camera, CheckCircle, Clock } from 'lucide-react';

export default function MedicationChecklist({ medications, onToggleMedication, onVerifyWithPhoto }) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Today's Medications</h2>
        <button
          type="button"
          onClick={onVerifyWithPhoto}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          <Camera className="w-4 h-4" />
          Verify with Photo
        </button>
      </div>

      <div className="space-y-4">
        {medications.map((med) => (
          <div
            key={med.id}
            className={`border-2 rounded-lg p-4 transition ${
              med.taken ? 'border-green-300 bg-green-50' : 'border-gray-300 bg-white'
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => onToggleMedication(med.id)}
                  className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition ${
                    med.taken
                      ? 'bg-green-500 border-green-500'
                      : 'border-gray-300 hover:border-blue-500'
                  }`}
                >
                  {med.taken && <CheckCircle className="w-6 h-6 text-white" />}
                </button>
                <div>
                  <h3 className="font-bold text-lg text-gray-800">{med.name}</h3>
                  <p className="text-gray-600">{med.dosage}</p>
                </div>
              </div>
              <div className="text-right">
                <div className="flex items-center gap-2 text-gray-600 justify-end">
                  <Clock className="w-4 h-4" />
                  <span>{med.time}</span>
                </div>
                <p className="text-sm text-gray-500">{med.frequency}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

