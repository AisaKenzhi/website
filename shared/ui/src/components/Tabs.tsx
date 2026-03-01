import React, { useState } from 'react';

interface Tab {
  id: string;
  label: string;
  content: React.ReactNode;
}

interface TabsProps {
  tabs: Tab[];
  defaultTab?: string;
  variant?: 'underline' | 'pills' | 'boxed';
}

export const Tabs: React.FC<TabsProps> = ({
  tabs,
  defaultTab,
  variant = 'underline',
}) => {
  const [activeTab, setActiveTab] = useState(defaultTab || tabs[0]?.id);

  const variants = {
    underline: 'border-b border-gray-200',
    pills: 'bg-gray-100 rounded-lg p-1',
    boxed: 'border border-gray-200 rounded-lg',
  };

  const tabVariants = {
    underline: (isActive: boolean) =>
      `pb-3 px-4 text-sm font-medium transition-colors ${
        isActive
          ? 'text-blue-600 border-b-2 border-blue-600'
          : 'text-gray-500 hover:text-gray-700'
      }`,
    pills: (isActive: boolean) =>
      `px-4 py-2 text-sm font-medium rounded-md transition-colors ${
        isActive ? 'bg-white text-gray-900 shadow' : 'text-gray-600 hover:text-gray-900'
      }`,
    boxed: (isActive: boolean) =>
      `px-4 py-2 text-sm font-medium transition-colors ${
        isActive ? 'bg-blue-600 text-white' : 'text-gray-600 hover:text-gray-900'
      }`,
  };

  return (
    <div>
      <div className={`flex ${variants[variant]}`}>
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={tabVariants[variant](activeTab === tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className="py-4">
        {tabs.find((tab) => tab.id === activeTab)?.content}
      </div>
    </div>
  );
};
