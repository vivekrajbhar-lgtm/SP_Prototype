import React from 'react';
import { Sun, Moon, Bell, Search, Home, FileText, ClipboardList, Code } from 'lucide-react';
import { SOWGeneratorModal } from './SOWGeneratorModal';
import { jsPDF } from 'jspdf';
import { saveAs } from 'file-saver';
import { ArchitectureData } from './SOW/ArchitectureData';

interface HeaderProps {
    setActiveView: (view: string) => void;
    isDarkMode: boolean;
    toggleDarkMode: () => void;
}

const Header: React.FC<HeaderProps> = ({ setActiveView, isDarkMode, toggleDarkMode }) => {
    const [isSOWModalOpen, setIsSOWModalOpen] = React.useState(false);
    const [isDownloadingCode, setIsDownloadingCode] = React.useState(false);

    const handleDownloadCodeArchitecture = () => {
        try {
            setIsDownloadingCode(true);
            const blob = new Blob([ArchitectureData], { type: "text/markdown;charset=utf-8" });
            saveAs(blob, "Software_Architecture_Development.md");
        } catch (error) {
            console.error("Failed to download code architecture doc:", error);
            alert("Failed to download document.");
        } finally {
            setIsDownloadingCode(false);
        }
    };

    return (
        <header className="h-16 bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between px-6 transition-colors duration-300 z-10 relative">
            {/* Left: Search (Global) */}
            <div className="flex items-center">
                <div className="relative hidden md:block">
                    <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" />
                    <input
                        type="text"
                        placeholder="Search products, issuers, ISINs..."
                        className="pl-10 pr-4 py-2 bg-slate-100 dark:bg-slate-700 text-slate-900 dark:text-slate-100 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 w-64 lg:w-96 transition-all"
                    />
                </div>
            </div>

            {/* Right: Actions */}
            <div className="flex items-center space-x-4">
                <button
                    onClick={() => setIsSOWModalOpen(true)}
                    className="flex items-center gap-2 px-3 py-1.5 bg-indigo-50 text-indigo-600 rounded-md hover:bg-indigo-100 dark:bg-indigo-900/30 dark:text-indigo-400 transition-colors"
                >
                    <ClipboardList className="w-4 h-4" />
                    <span className="text-sm font-medium">Tech SOW</span>
                </button>
                <button
                    onClick={handleDownloadCodeArchitecture}
                    disabled={isDownloadingCode}
                    className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 text-slate-700 rounded-md hover:bg-slate-200 dark:bg-slate-700 dark:text-slate-300 transition-colors disabled:opacity-50"
                >
                    <Code className="w-4 h-4" />
                    <span className="text-sm font-medium">{isDownloadingCode ? 'Downloading...' : 'Code Structure'}</span>
                </button>
                <button
                    onClick={() => setActiveView('DASHBOARD')}
                    className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-400 transition-colors"
                >
                    <Home className="w-5 h-5" />
                </button>
                <button
                    onClick={toggleDarkMode}
                    className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-400 transition-colors"
                >
                    {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                </button>
                <button className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-400 transition-colors relative">
                    <Bell className="w-5 h-5" />
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white dark:ring-slate-800"></span>
                </button>
                <div className="flex items-center space-x-2 pl-4 border-l border-slate-200 dark:border-slate-700 cursor-pointer hover:opacity-80 transition-opacity">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold text-sm shadow-md">
                        AD
                    </div>
                    <div className="hidden md:block">
                        <p className="text-sm font-medium text-slate-700 dark:text-slate-200">Admin User</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">System Administrator</p>
                    </div>
                </div>
            </div>

            <SOWGeneratorModal isOpen={isSOWModalOpen} onClose={() => setIsSOWModalOpen(false)} />
        </header>
    );
};

export default Header;
