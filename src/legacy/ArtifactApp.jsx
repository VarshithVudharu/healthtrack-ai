import { useState } from 'react';
import { Calendar, Camera, MessageSquare, Users, Activity, Clock, CheckCircle, XCircle, TrendingUp } from 'lucide-react';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isCaregiver, setIsCaregiver] = useState(false);
  const [chatMessages, setChatMessages] = useState([
    { role: 'assistant', content: 'Hello! I\'m your medication assistant. How can I help you today?' }
  ]);
  const [chatInput, setChatInput] = useState('');

  // Sample medications
  const [medications, setMedications] = useState([
    { id: 1, name: 'Metformin', dosage: '500mg', time: '08:00', frequency: 'Daily', taken: true },
    { id: 2, name: 'Lisinopril', dosage: '10mg', time: '08:00', frequency: 'Daily', taken: true },
    { id: 3, name: 'Atorvastatin', dosage: '20mg', time: '20:00', frequency: 'Daily', taken: false },
    { id: 4, name: 'Aspirin', dosage: '81mg', time: '08:00', frequency: 'Daily', taken: true },
  ]);

  // Weekly adherence data
  const [weeklyData] = useState([
    { day: 'Mon', taken: 4, total: 4, percentage: 100 },
    { day: 'Tue', taken: 4, total: 4, percentage: 100 },
    { day: 'Wed', taken: 3, total: 4, percentage: 75 },
    { day: 'Thu', taken: 4, total: 4, percentage: 100 },
    { day: 'Fri', taken: 4, total: 4, percentage: 100 },
    { day: 'Sat', taken: 3, total: 4, percentage: 75 },
    { day: 'Sun', taken: 4, total: 4, percentage: 100 }
  ]);

  const overallAdherence = Math.round((medications.filter(m => m.taken).length / medications.length) * 100);
  const currentStreak = 6;

  const toggleMedication = (id) => {
    setMedications(medications.map(med => 
      med.id === id ? { ...med, taken: !med.taken } : med
    ));
  };

  const handlePhotoUpload = () => {
    alert('📸 Camera simulation: Photo captured successfully!\n\nIn production, this would use the device camera to verify medication.');
  };

  const handleSendMessage = () => {
    if (!chatInput.trim()) return;
    
    const newMessages = [
      ...chatMessages,
      { role: 'user', content: chatInput },
      { role: 'assistant', content: getAIResponse(chatInput) }
    ];
    setChatMessages(newMessages);
    setChatInput('');
  };

  const getAIResponse = (message) => {
    const lowerMsg = message.toLowerCase();
    if (lowerMsg.includes('side effect') || lowerMsg.includes('reaction')) {
      return 'Common side effects vary by medication. For Metformin, nausea is common initially. Always contact your doctor if you experience severe side effects.';
    } else if (lowerMsg.includes('forget') || lowerMsg.includes('miss')) {
      return 'If you miss a dose, take it as soon as you remember. If it\'s almost time for your next dose, skip the missed dose. Never double up.';
    } else if (lowerMsg.includes('food')) {
      return 'Some medications should be taken with food (like Metformin), while others work better on an empty stomach. Check your medication labels or ask your pharmacist.';
    } else {
      return 'I can help with medication questions, side effects, timing, and adherence tips. What would you like to know?';
    }
  };

  const suggestedQuestions = [
    'What are common side effects?',
    'What if I forget a dose?',
    'Should I take medications with food?'
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-blue-600 text-white shadow-lg">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Activity className="w-8 h-8" />
              <div>
                <h1 className="text-2xl font-bold">HealthTrack AI</h1>
                <p className="text-blue-100 text-sm">Medication Adherence Assistant</p>
              </div>
            </div>
            <button
              onClick={() => setIsCaregiver(!isCaregiver)}
              className="flex items-center gap-2 bg-blue-700 hover:bg-blue-800 px-4 py-2 rounded-lg transition"
            >
              <Users className="w-4 h-4" />
              {isCaregiver ? 'Patient View' : 'Caregiver View'}
            </button>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white border-b shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex gap-1">
            {['dashboard', 'checklist', 'calendar', 'chat'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-3 font-medium capitalize transition ${
                  activeTab === tab
                    ? 'text-blue-600 border-b-2 border-blue-600'
                    : 'text-gray-600 hover:text-blue-600'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            {/* Stats Cards */}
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
                <p className="mt-4 text-sm text-gray-600">🔥 Keep it up! You're doing great!</p>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm">Today's Progress</p>
                    <p className="text-3xl font-bold text-blue-600">
                      {medications.filter(m => m.taken).length}/{medications.length}
                    </p>
                  </div>
                  <Activity className="w-12 h-12 text-blue-600" />
                </div>
                <p className="mt-4 text-sm text-gray-600">medications taken</p>
              </div>
            </div>

            {/* Weekly Overview */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-4">Weekly Overview</h2>
              <div className="grid grid-cols-7 gap-2">
                {weeklyData.map((day, idx) => (
                  <div key={idx} className="text-center">
                    <p className="text-sm font-medium text-gray-600 mb-2">{day.day}</p>
                    <div className={`aspect-square rounded-lg flex items-center justify-center ${
                      day.percentage === 100 ? 'bg-green-100 text-green-700' :
                      day.percentage >= 75 ? 'bg-yellow-100 text-yellow-700' :
                      'bg-red-100 text-red-700'
                    }`}>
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
        )}

        {activeTab === 'checklist' && (
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-800">Today's Medications</h2>
              <button
                onClick={handlePhotoUpload}
                className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
              >
                <Camera className="w-4 h-4" />
                Verify with Photo
              </button>
            </div>

            <div className="space-y-4">
              {medications.map(med => (
                <div
                  key={med.id}
                  className={`border-2 rounded-lg p-4 transition ${
                    med.taken ? 'border-green-300 bg-green-50' : 'border-gray-300 bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <button
                        onClick={() => toggleMedication(med.id)}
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
                      <div className="flex items-center gap-2 text-gray-600">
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
        )}

        {activeTab === 'calendar' && (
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
                        <p className={`text-2xl font-bold ${
                          day.percentage === 100 ? 'text-green-600' :
                          day.percentage >= 75 ? 'text-yellow-600' :
                          'text-red-600'
                        }`}>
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
                        day.percentage === 100 ? 'bg-green-500' :
                        day.percentage >= 75 ? 'bg-yellow-500' :
                        'bg-red-500'
                      }`}
                      style={{ width: `${day.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'chat' && (
          <div className="bg-white rounded-lg shadow-md p-6 h-[600px] flex flex-col">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <MessageSquare className="w-6 h-6" />
              AI Medication Assistant
            </h2>

            {/* Suggested Questions */}
            <div className="mb-4 flex flex-wrap gap-2">
              {suggestedQuestions.map((q, idx) => (
                <button
                  key={idx}
                  onClick={() => setChatInput(q)}
                  className="text-sm bg-blue-50 text-blue-600 px-3 py-1 rounded-full hover:bg-blue-100 transition"
                >
                  {q}
                </button>
              ))}
            </div>

            {/* Chat Messages */}
            <div className="flex-1 overflow-y-auto space-y-4 mb-4 border rounded-lg p-4 bg-gray-50">
              {chatMessages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] rounded-lg p-3 ${
                      msg.role === 'user'
                        ? 'bg-blue-600 text-white'
                        : 'bg-white border border-gray-300 text-gray-800'
                    }`}
                  >
                    <p className="text-sm">{msg.content}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Chat Input */}
            <div className="flex gap-2">
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Ask about your medications..."
                className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                onClick={handleSendMessage}
                className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
              >
                Send
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;

