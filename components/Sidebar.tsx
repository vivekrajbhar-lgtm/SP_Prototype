import React, { useState } from 'react';
import { ArrowRightIcon, ArrowLeftIcon } from './icons';
import { navItems, NavItemConfig } from './navigationConfig';

interface SidebarProps {
    activeView: string;
    setActiveView: (view: string) => void;
    isOpen: boolean;
    toggleSidebar: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeView, setActiveView, isOpen, toggleSidebar }) => {
    const [expandedItems, setExpandedItems] = useState<string[]>([]);

    const toggleExpand = (label: string) => {
        setExpandedItems(prev =>
            prev.includes(label) ? prev.filter(i => i !== label) : [...prev, label]
        );
    };

    const renderNavItem = (item: NavItemConfig, depth = 0) => {
        const isActive = item.view === activeView;
        const isExpanded = expandedItems.includes(item.label);
        const hasChildren = item.children && item.children.length > 0;
        const Icon = item.icon;

        // Styling logic: Top-level items are larger, sub-items smaller
        const fontSizeClass = depth === 0 ? 'text-base font-semibold' : 'text-sm font-normal';
        const paddingClass = depth > 0 ? 'pl-12' : 'p-3';

        return (
            <li key={item.label} className="mb-1">
                <div
                    onClick={() => {
                        if (hasChildren) {
                            toggleExpand(item.label);
                        } else if (item.view) {
                            setActiveView(item.view);
                        }
                    }}
                    className={`flex items-center ${paddingClass} rounded-lg cursor-pointer transition-colors duration-200 ${isActive && !hasChildren
                        ? 'bg-blue-600 text-white shadow-lg'
                        : 'text-slate-300 hover:bg-slate-700 hover:text-white'
                        }`}
                >
                    {Icon && <Icon className="w-6 h-6 mr-4" />}
                    <span className={`${fontSizeClass} flex-1`}>{item.label}</span>
                    {hasChildren && (
                        <svg
                            className={`w-4 h-4 transition-transform ${isExpanded ? 'transform rotate-180' : ''}`}
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                    )}
                </div>
                {hasChildren && isExpanded && (
                    <ul className="mt-1">
                        {item.children!.map(child => renderNavItem(child, depth + 1))}
                    </ul>
                )}
            </li>
        );
    };

    return (
        <>
            {/* Toggle Button when sidebar is closed */}
            {!isOpen && (
                <button
                    onClick={toggleSidebar}
                    className="fixed left-0 top-20 z-[60] p-3 bg-blue-600 text-white rounded-r-lg shadow-xl hover:bg-blue-700 transition-all hover:pr-4"
                    aria-label="Open Sidebar"
                >
                    <ArrowRightIcon className="w-6 h-6" />
                </button>
            )}

            <aside className={`w-64 bg-[#0F172A] text-white p-4 flex flex-col h-screen fixed z-40 transition-transform duration-300 ease-in-out border-r border-slate-800 ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                <div className="flex justify-between items-start mb-8 relative">
                    <div className="mt-2">
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                                <span className="text-white font-bold text-xl">C</span>
                            </div>
                            <h1 className="text-2xl font-bold text-white tracking-tight">Cashtrea</h1>
                        </div>
                        <p className="text-xs text-slate-400 mt-1 ml-10">SP Module v2.0</p>
                    </div>
                    <button
                        onClick={toggleSidebar}
                        className="text-slate-400 hover:text-white p-1 absolute right-0 top-0"
                        aria-label="Close Sidebar"
                    >
                        <ArrowLeftIcon className="w-6 h-6" />
                    </button>
                </div>
                <nav className="flex-1 overflow-y-auto">
                    <ul>
                        {navItems.map(item => renderNavItem(item))}
                    </ul>
                </nav>
                <div className="mt-auto pt-4 border-t border-slate-800">
                    <div className="bg-slate-800/50 rounded-xl p-4 flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold">
                            AD
                        </div>
                        <div>
                            <p className="text-sm font-medium text-white">Admin User</p>
                            <p className="text-xs text-slate-400">System Admin</p>
                        </div>
                    </div>
                </div>
            </aside>
        </>
    );
};

export default Sidebar;
