export default function Tabs({ tabs, activeTab, onChange }) {
  return (
    <div className="flex gap-1">
      {tabs.map((tab) => (
        <button
          key={tab}
          type="button"
          onClick={() => onChange(tab)}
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
  );
}

