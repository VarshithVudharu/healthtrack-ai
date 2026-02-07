import { useMemo, useState } from 'react';
import { sampleMedications, sampleWeeklyData } from '../data/sampleData.js';
import { getAIResponse, suggestedQuestions } from '../features/chat/ai.js';

export function useHealthTrackDemoState() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isCaregiver, setIsCaregiver] = useState(false);

  const [chatMessages, setChatMessages] = useState([
    { role: 'assistant', content: "Hello! I'm your medication assistant. How can I help you today?" },
  ]);
  const [chatInput, setChatInput] = useState('');

  const [medications, setMedications] = useState(sampleMedications);
  const [weeklyData] = useState(sampleWeeklyData);

  const overallAdherence = useMemo(() => {
    if (medications.length === 0) return 0;
    return Math.round((medications.filter((m) => m.taken).length / medications.length) * 100);
  }, [medications]);

  // Demo/static for now.
  const currentStreak = 6;

  function toggleMedication(id) {
    setMedications((prev) => prev.map((m) => (m.id === id ? { ...m, taken: !m.taken } : m)));
  }

  function handlePhotoUpload() {
    alert(
      'Camera simulation: Photo captured successfully!\n\nIn production, this would use the device camera to verify medication.',
    );
  }

  function sendChatMessage() {
    const trimmed = chatInput.trim();
    if (!trimmed) return;

    setChatMessages((prev) => [
      ...prev,
      { role: 'user', content: trimmed },
      { role: 'assistant', content: getAIResponse(trimmed) },
    ]);
    setChatInput('');
  }

  return {
    // Navigation / roles
    activeTab,
    setActiveTab,
    isCaregiver,
    toggleCaregiver: () => setIsCaregiver((v) => !v),

    // Meds + adherence
    medications,
    toggleMedication,
    weeklyData,
    overallAdherence,
    currentStreak,

    // Chat
    chatMessages,
    chatInput,
    setChatInput,
    sendChatMessage,
    suggestedQuestions,

    // Photo verify (demo)
    handlePhotoUpload,
  };
}

