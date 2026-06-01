import React, { useState, useMemo } from 'react';
import { HolidayCalendar } from '../../types';
import { SearchIcon, MenuIcon, ArrowLeftIcon, CalendarIcon } from '../icons';

interface HolidayCalendarSidebarProps {
    data: HolidayCalendar[];
    onSelect: (calendar: HolidayCalendar) => void;
}

const HolidayCalendarSidebar: React.FC<HolidayCalendarSidebarProps> = ({ data, onSelect }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');

    const filteredCalendars = useMemo(() => {
        if (!searchTerm) return data;
        const lowerTerm = searchTerm.toLowerCase();
        return data.filter(calendar =>
            calendar.name.toLowerCase().includes(lowerTerm) ||
            calendar.country?.toLowerCase().includes(lowerTerm)
        );
    }, [data, searchTerm]);

    if (!isOpen) {
        return (
            <div className="h-full py-4 pr-2">
                <button
                    onClick={() => setIsOpen(true)}
                    className="h-12 w-6 flex items-center justify-center bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-r-lg shadow-md hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors text-slate-500 dark:text-slate-400"
                    title="Open Holiday Calendar Search"
                >
                    <MenuIcon className="h-4 w-4" />
                </button>
            </div>
        );
    }

    return (
        <div className="w-80 h-full bg-white dark:bg-slate-800 border-r border-slate-200 dark:border-slate-700 flex flex-col transition-all duration-300 ease-in-out mr-4 rounded-l-xl shadow-sm">
            <div className="p-4 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center">
                <h3 className="font-semibold text-slate-800 dark:text-slate-100">Search Calendar</h3>
                <button
                    onClick={() => setIsOpen(false)}
                    className="p-1 rounded-md hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-400 transition-colors"
                >
                    <ArrowLeftIcon className="h-4 w-4" />
                </button>
            </div>

            <div className="p-4 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
                <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <SearchIcon className="h-4 w-4 text-slate-400" />
                    </div>
                    <input
                        type="text"
                        className="block w-full pl-10 pr-3 py-2 border border-slate-300 dark:border-slate-600 rounded-md leading-5 bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                        placeholder="Search Name or Country..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            <div className="flex-1 overflow-y-auto">
                {filteredCalendars.length > 0 ? (
                    <ul className="divide-y divide-slate-200 dark:divide-slate-700">
                        {filteredCalendars.map((calendar) => (
                            <li
                                key={calendar.id}
                                onClick={() => onSelect(calendar)}
                                className="cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors duration-150"
                            >
                                <div className="px-4 py-3">
                                    <div className="flex items-center justify-between mb-1">
                                        <p className="text-sm font-medium text-blue-600 dark:text-blue-400 truncate">
                                            {calendar.name}
                                        </p>
                                        {calendar.holidayType && (
                                            <span className="px-1.5 py-0.5 text-[10px] font-semibold rounded-full bg-slate-100 text-slate-800 dark:bg-slate-900 dark:text-slate-200 border border-slate-200 dark:border-slate-700">
                                                {calendar.holidayType}
                                            </span>
                                        )}
                                    </div>
                                    <div className="flex items-center">
                                        <CalendarIcon className="flex-shrink-0 mr-1.5 h-3 w-3 text-slate-400" />
                                        <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                                            {calendar.country || 'N/A'} • {calendar.calendarYears?.length || 0} Years
                                        </p>
                                    </div>
                                </div>
                            </li>
                        ))}
                    </ul>
                ) : (
                    <div className="p-4 text-center text-sm text-slate-500 dark:text-slate-400">
                        No calendars found.
                    </div>
                )}
            </div>
        </div>
    );
};

export default HolidayCalendarSidebar;
