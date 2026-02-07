export function getAIResponse(message) {
  const lowerMsg = message.toLowerCase();
  if (lowerMsg.includes('side effect') || lowerMsg.includes('reaction')) {
    return 'Common side effects vary by medication. For Metformin, nausea is common initially. Always contact your doctor if you experience severe side effects.';
  }
  if (lowerMsg.includes('forget') || lowerMsg.includes('miss')) {
    return "If you miss a dose, take it as soon as you remember. If it's almost time for your next dose, skip the missed dose. Never double up.";
  }
  if (lowerMsg.includes('food')) {
    return 'Some medications should be taken with food (like Metformin), while others work better on an empty stomach. Check your medication labels or ask your pharmacist.';
  }
  return 'I can help with medication questions, side effects, timing, and adherence tips. What would you like to know?';
}

export const suggestedQuestions = [
  'What are common side effects?',
  'What if I forget a dose?',
  'Should I take medications with food?',
];

