import React from 'react';

interface SidebarProps {
  items?: Array<{
    icon?: React.ReactNode;
    label: string;
    href?: string;
    active?: boolean;
    onClick?: () => void;
  }>;
  collapsed?: boolean;
  className?: string;
}

export const Sidebar: React.FC<SidebarProps> = ({
  items = [],
  collapsed = false,
  className = '',
}) => {
  return (
    <aside className={`bg-gray-900 text-white h-full ${collapsed ? 'w-16' : 'w-64'} ${className}`}>
      <nav className="p-4 space-y-1">
        {items.map((item, index) => (
          <a
            key={index}
            href={item.href}
            onClick={item.onClick}
            className={`
              flex items-center px-3 py-2 rounded-lg transition-colors
              ${item.active ? 'bg-gray-800' : 'hover:bg-gray-800'}
              ${collapsed ? 'justify-center' : ''}
            `}
          >
            {item.icon && <span className="w-5 h-5">{item.icon}</span>}
            {!collapsed && <span className="ml-3">{item.label}</span>}
          </a>
        ))}
      </nav>
    </aside>
  );
};
