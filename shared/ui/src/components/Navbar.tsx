import React from 'react';

interface NavbarProps {
  logo?: React.ReactNode;
  links?: Array<{ label: string; href: string }>;
  actions?: React.ReactNode;
  className?: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  logo,
  links = [],
  actions,
  className = '',
}) => {
  return (
    <nav className={`bg-white border-b border-gray-200 px-4 py-3 ${className}`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-8">
          {logo && <div className="text-xl font-bold">{logo}</div>}
          {links.length > 0 && (
            <div className="hidden md:flex space-x-4">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-gray-600 hover:text-gray-900 transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          )}
        </div>
        {actions && <div className="flex items-center space-x-3">{actions}</div>}
      </div>
    </nav>
  );
};
