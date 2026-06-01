import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  MessageSquare,
  BrainCircuit,
  LineChart,
  Library,
  LogOut,
  Calculator
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { cn } from '../lib/utils';

const Sidebar: React.FC = () => {
  const { user, logout } = useAuth();

  const navItems = [
    { name: 'AI Tutor', icon: MessageSquare, path: '/tutor' },
    { name: 'Practice Hub', icon: BrainCircuit, path: '/practice' },
    { name: 'Graphing', icon: LineChart, path: '/graphing' },
    { name: 'Learn Hub', icon: Library, path: '/learn' },
  ];

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-slate-950 border-r border-slate-800 flex flex-col z-50">
      <div className="p-6">
        <div className="flex items-center gap-2 mb-8">
          <Calculator className="w-8 h-8 text-brand-primary" />
          <span className="text-xl font-bold tracking-tight text-white">MathItOut</span>
        </div>

        <nav className="space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors",
                  isActive
                    ? "bg-brand-primary/10 text-brand-primary"
                    : "text-slate-400 hover:text-slate-100 hover:bg-slate-900"
                )
              }
            >
              <item.icon className="w-5 h-5" />
              {item.name}
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="mt-auto p-4 border-t border-slate-800">
        {user && (
          <div className="flex items-center gap-3 px-2 mb-4">
            <img
              src={user.photoURL || ''}
              alt={user.displayName || 'User'}
              className="w-8 h-8 rounded-full border border-slate-700"
            />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white truncate">
                {user.displayName}
              </p>
            </div>
          </div>
        )}
        <button
          onClick={logout}
          className="flex items-center gap-3 px-4 py-2 w-full text-left text-sm font-medium text-slate-400 hover:text-red-400 hover:bg-red-400/5 rounded-lg transition-colors"
        >
          <LogOut className="w-5 h-5" />
          Logout
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
