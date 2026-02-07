import PageShell from '../shared/ui/PageShell.jsx';
import Dashboard from '../features/dashboard/Dashboard.jsx';
import MedicationChecklist from '../features/medications/MedicationChecklist.jsx';
import AdherenceCalendar from '../features/calendar/AdherenceCalendar.jsx';
import ChatAssistant from '../features/chat/ChatAssistant.jsx';
import { useHealthTrackDemoState } from './useHealthTrackDemoState.js';

export default function App() {
  const state = useHealthTrackDemoState();

  return (
    <PageShell
      activeTab={state.activeTab}
      onTabChange={state.setActiveTab}
      isCaregiver={state.isCaregiver}
      onToggleCaregiver={state.toggleCaregiver}
    >
      {state.activeTab === 'dashboard' && (
        <Dashboard
          medications={state.medications}
          weeklyData={state.weeklyData}
          overallAdherence={state.overallAdherence}
          currentStreak={state.currentStreak}
          isCaregiver={state.isCaregiver}
        />
      )}

      {state.activeTab === 'checklist' && (
        <MedicationChecklist
          medications={state.medications}
          onToggleMedication={state.toggleMedication}
          onVerifyWithPhoto={state.handlePhotoUpload}
        />
      )}

      {state.activeTab === 'calendar' && <AdherenceCalendar weeklyData={state.weeklyData} />}

      {state.activeTab === 'chat' && (
        <ChatAssistant
          chatMessages={state.chatMessages}
          chatInput={state.chatInput}
          onChatInputChange={state.setChatInput}
          onSendMessage={state.sendChatMessage}
          suggestedQuestions={state.suggestedQuestions}
          onPickSuggestedQuestion={state.setChatInput}
        />
      )}
    </PageShell>
  );
}

