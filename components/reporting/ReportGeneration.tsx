import React, { useState } from 'react';
import { Search, ChevronRight, ChevronLeft, ChevronsRight, ChevronsLeft, FileText, X } from 'lucide-react';

const AVAILABLE_REPORTS = [
    'AUM', 'CreditRating', 'DTDMaster', 'SBIDTD', 'FurtherIssuance',
    'ListingObligationsAndDisclosure', 'AUM_Risk', 'SOA', 'Top10', 'TermDet'
];

const ReportGeneration: React.FC = () => {
    const [selectedReport, setSelectedReport] = useState('');
    const [availableItems, setAvailableItems] = useState<string[]>(AVAILABLE_REPORTS);
    const [selectedItems, setSelectedItems] = useState<string[]>([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleMoveRight = () => {
        // Find items visible in filtered list to move? 
        // For simplicity, let's just move everything that matches search or is selected.
        // But dual list boxes usually have validation. 
        // Based on screenshot, it's selecting a REPORT type or columns.
        // "Report" field is separate.
        // Let's assume the screenshot modal IS the report selection.
        return;
    };

    // Actually, looking at the screenshot, the modal IS for searching/selecting report types.
    // "Enter text to search..." and the list.
    // The dual list usually implies selecting columns for a dynamically generated report.
    // Let's implement a dual list box for report column selection or report type selection?
    // The screenshot has "Report" field at top, and then a modal popup with dual lists.
    // So you click "Report" field, and it opens this modal to select report type? Or maybe columns?
    // It says "Report" in the modal header.
    // And the list has "AUM", "CreditRating". These are report NAMES.
    // So the dual list is likely to select WHICH reports to run or maybe just one?
    // Dual list usually means "Select Multiple".

    // I will implement it as: Select one or more reports from the list.

    const filteredAvailable = availableItems.filter(item =>
        item.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const moveAllRight = () => {
        setSelectedItems([...selectedItems, ...filteredAvailable]);
        setAvailableItems(availableItems.filter(item => !filteredAvailable.includes(item)));
    };

    const moveRight = (item: string) => {
        setSelectedItems([...selectedItems, item]);
        setAvailableItems(availableItems.filter(i => i !== item));
    };

    const moveLeft = (item: string) => {
        setAvailableItems([...availableItems, item]);
        setSelectedItems(selectedItems.filter(i => i !== item));
    };

    const moveAllLeft = () => {
        setAvailableItems([...availableItems, ...selectedItems]);
        setSelectedItems([]);
    };

    return (
        <div className="p-6 h-full flex flex-col">
            <h2 className="text-2xl font-bold text-orange-500 mb-6">Report</h2>

            <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700 flex-1">
                <div className="mb-6 max-w-md relative">
                    <label className="block text-xs font-medium text-slate-500 mb-1">Report</label>
                    <div
                        onClick={() => setIsModalOpen(true)}
                        className="w-full p-2 border rounded text-sm dark:bg-slate-900 dark:border-slate-600 cursor-pointer flex justify-between items-center bg-white dark:bg-slate-900 hover:border-blue-500"
                    >
                        <span className={selectedItems.length ? 'text-slate-900 dark:text-slate-100' : 'text-slate-400'}>
                            {selectedItems.length > 0 ? selectedItems.join(', ') : 'Select Report...'}
                        </span>
                        <ChevronRight className="w-4 h-4 text-slate-400" />
                    </div>
                </div>

                {selectedItems.length > 0 && (
                    <div className="p-4 bg-slate-50 dark:bg-slate-900 rounded border border-slate-200 dark:border-slate-700">
                        <h3 className="font-semibold mb-2">Selected Reports:</h3>
                        <ul className="list-disc list-inside text-sm text-slate-700 dark:text-slate-300">
                            {selectedItems.map(item => <li key={item}>{item}</li>)}
                        </ul>
                    </div>
                )}
            </div>

            {/* Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white dark:bg-slate-800 rounded-lg shadow-xl w-[800px] max-w-full flex flex-col max-h-[90vh]">
                        <div className="flex justify-between items-center p-4 border-b border-slate-200 dark:border-slate-700">
                            <h3 className="text-lg font-semibold text-orange-500">Report Selection</h3>
                            <button onClick={() => setIsModalOpen(false)}><X className="w-5 h-5 text-slate-500" /></button>
                        </div>

                        <div className="p-6 flex-1 overflow-auto">
                            <label className="block text-xs font-medium text-slate-500 mb-1">Enter text to search...</label>
                            <input
                                type="text"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full p-2 border rounded mb-4 dark:bg-slate-900 dark:border-slate-600"
                            />

                            <div className="flex items-start gap-4 h-[300px]">
                                {/* Available List */}
                                <div className="flex-1 border rounded h-full overflow-y-auto dark:border-slate-600">
                                    {filteredAvailable.map(item => (
                                        <div
                                            key={item}
                                            onClick={() => moveRight(item)}
                                            className="p-2 hover:bg-blue-50 dark:hover:bg-slate-700 cursor-pointer text-sm"
                                        >
                                            {item}
                                        </div>
                                    ))}
                                </div>

                                {/* Controls */}
                                <div className="flex flex-col gap-2 justify-center h-full">
                                    <button onClick={moveAllRight} className="p-2 bg-blue-600 text-white rounded hover:bg-blue-700"><ChevronsRight className="w-4 h-4" /></button>
                                    <button className="p-2 bg-blue-600 text-white rounded hover:bg-blue-700"><ChevronRight className="w-4 h-4" /></button>
                                    <button className="p-2 bg-blue-600 text-white rounded hover:bg-blue-700"><ChevronLeft className="w-4 h-4" /></button>
                                    <button onClick={moveAllLeft} className="p-2 bg-blue-600 text-white rounded hover:bg-blue-700"><ChevronsLeft className="w-4 h-4" /></button>
                                </div>

                                {/* Selected List */}
                                <div className="flex-1 border rounded h-full overflow-y-auto dark:border-slate-600 bg-slate-50 dark:bg-slate-900">
                                    {selectedItems.map(item => (
                                        <div
                                            key={item}
                                            onClick={() => moveLeft(item)}
                                            className="p-2 hover:bg-red-50 dark:hover:bg-red-900/20 cursor-pointer text-sm"
                                        >
                                            {item}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="p-4 border-t border-slate-200 dark:border-slate-700 flex justify-end space-x-2">
                            <button
                                onClick={() => setIsModalOpen(false)}
                                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 font-medium"
                            >
                                OK
                            </button>
                            <button
                                onClick={() => setIsModalOpen(false)}
                                className="px-4 py-2 border border-slate-300 dark:border-slate-600 rounded hover:bg-slate-100 dark:hover:bg-slate-700"
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ReportGeneration;
