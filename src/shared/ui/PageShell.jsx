import { Activity, Users } from 'lucide-react';
import Tabs from './Tabs.jsx';

const DEFAULT_TABS = ['dashboard', 'checklist', 'calendar', 'chat'];

export default function PageShell({
  children,
  isCaregiver,
  onToggleCaregiver,
  activeTab,
  onTabChange,
  tabs = DEFAULT_TABS,
}) {
  return (
    <div className="min-h-screen bg-gray-50">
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
              type="button"
              onClick={onToggleCaregiver}
              className="flex items-center gap-2 bg-blue-700 hover:bg-blue-800 px-4 py-2 rounded-lg transition"
            >
              <Users className="w-4 h-4" />
              {isCaregiver ? 'Patient View' : 'Caregiver View'}
            </button>
          </div>
        </div>
      </header>

      <nav className="bg-white border-b shadow-sm">
        <div className="container mx-auto px-4">
          <Tabs tabs={tabs} activeTab={activeTab} onChange={onTabChange} />
        </div>
      </nav>

      <main className="container mx-auto px-4 py-8">{children}</main>
    </div>
  );
}

