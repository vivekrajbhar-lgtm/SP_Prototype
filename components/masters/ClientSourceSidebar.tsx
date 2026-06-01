import React, { useState, useMemo } from 'react';
import { ClientSource } from '../../types';
import { SearchIcon, MenuIcon, ArrowLeftIcon, DocumentTextIcon } from '../icons';

interface ClientSourceSidebarProps {
    data: ClientSource[];
    onSelect: (clientSource: ClientSource) => void;
}

const ClientSourceSidebar: React.FC<ClientSourceSidebarProps> = ({ data, onSelect }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');

    const filteredSources = useMemo(() => {
        if (!searchTerm) return data;
        const lowerTerm = searchTerm.toLowerCase();
        return data.filter(source =>
            source.name.toLowerCase().includes(lowerTerm)
        );
    }, [data, searchTerm]);

    if (!isOpen) {
        return (
            <div className="h-full py-4 pr-2">
                <button
                    onClick={() => setIsOpen(true)}
                    className="h-12 w-6 flex items-center justify-center bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-r-lg shadow-md hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors text-slate-500 dark:text-slate-400"
                    title="Open Client Source Search"
                >
                    <MenuIcon className="h-4 w-4" />
                </button>
            </div>
        );
    }

    return (
        <div className="w-80 h-full bg-white dark:bg-slate-800 border-r border-slate-200 dark:border-slate-700 flex flex-col transition-all duration-300 ease-in-out mr-4 rounded-l-xl shadow-sm">
            {/* Header */}
            <div className="p-4 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center">
                <h3 className="font-semibold text-slate-800 dark:text-slate-100">Search Client Source</h3>
                <button
                    onClick={() => setIsOpen(false)}
                    className="p-1 rounded-md hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-400 transition-colors"
                >
                    <ArrowLeftIcon className="h-4 w-4" />
                </button>
            </div>

            {/* Search Input */}
            <div className="p-4 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
                <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <SearchIcon className="h-4 w-4 text-slate-400" />
                    </div>
                    <input
                        type="text"
                        className="block w-full pl-10 pr-3 py-2 border border-slate-300 dark:border-slate-600 rounded-md leading-5 bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                        placeholder="Search Name..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            {/* List */}
            <div className="flex-1 overflow-y-auto">
                {filteredSources.length > 0 ? (
                    <ul className="divide-y divide-slate-200 dark:divide-slate-700">
                        {filteredSources.map((source) => (
                            <li
                                key={source.id}
                                onClick={() => onSelect(source)}
                                className="cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors duration-150"
                            >
                                <div className="px-4 py-3">
                                    <div className="flex items-center mb-1">
                                        <DocumentTextIcon className="flex-shrink-0 mr-2 h-4 w-4 text-slate-400" />
                                        <p className="text-sm font-medium text-blue-600 dark:text-blue-400 truncate">
                                            {source.name}
                                        </p>
                                    </div>
                                    {source.remarks && (
                                        <p className="text-xs text-slate-500 dark:text-slate-400 truncate ml-6">
                                            {source.remarks}
                                        </p>
                                    )}
                                </div>
                            </li>
                        ))}
                    </ul>
                ) : (
                    <div className="p-4 text-center text-sm text-slate-500 dark:text-slate-400">
                        No client sources found.
                    </div>
                )}
            </div>
        </div>
    );
};

export default ClientSourceSidebar;
