import React, { useState } from 'react';
import { X, FileSpreadsheet, FileText, Download, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import * as XLSX from 'xlsx';
import { Document, Packer, Paragraph, TextRun, HeadingLevel, Table, TableRow, TableCell, BorderStyle, WidthType } from 'docx';
import { saveAs } from 'file-saver';
import { SOWDataService } from './SOW/SOWDataService';

interface SOWGeneratorModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export const SOWGeneratorModal: React.FC<SOWGeneratorModalProps> = ({ isOpen, onClose }) => {
    const [generating, setGenerating] = useState(false);
    const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
    const [message, setMessage] = useState('');

    if (!isOpen) return null;

    const generateExcel = () => {
        try {
            setGenerating(true);
            const wb = XLSX.utils.book_new();

            const sowData = SOWDataService.getCombinedSOWData();
            const techStack = SOWDataService.getTechStack();

            // 1. Detailed Field Map Sheet
            const fieldMapSheet = XLSX.utils.json_to_sheet(sowData);
            XLSX.utils.book_append_sheet(wb, fieldMapSheet, "Detailed Field Map");

            // 2. Tech Stack Sheet
            const techSheet = XLSX.utils.json_to_sheet(techStack);
            XLSX.utils.book_append_sheet(wb, techSheet, "Tech Stack");

            // 3. DB Schema Summary (Derived)
            const uniqueTables = Array.from(new Set(sowData.map(item => item.targetTable)));
            const schemaData = uniqueTables.map(table => ({
                TableName: table,
                FieldCount: sowData.filter(d => d.targetTable === table).length,
                Fields: sowData.filter(d => d.targetTable === table).map(d => d.variable).join(', ')
            }));
            const schemaSheet = XLSX.utils.json_to_sheet(schemaData);
            XLSX.utils.book_append_sheet(wb, schemaSheet, "DB Schema Summary");

            const excelBuffer = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
            const data = new Blob([excelBuffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8' });
            saveAs(data, 'Detailed_Technical_SOW.xlsx');

            setStatus('success');
            setMessage('Detailed Excel SOW generated successfully!');
        } catch (error) {
            console.error(error);
            setStatus('error');
            setMessage('Failed to generate Excel file.');
        } finally {
            setGenerating(false);
        }
    };

    const generateWord = async () => {
        try {
            setGenerating(true);
            const sowData = SOWDataService.getCombinedSOWData();

            const doc = new Document({
                sections: [{
                    properties: {},
                    children: [
                        new Paragraph({
                            text: "Technical Scope of Work & Data Dictionary",
                            heading: HeadingLevel.HEADING_1,
                            spacing: { after: 200 }
                        }),
                        new Paragraph({
                            text: `Generated on: ${new Date().toLocaleDateString()}`,
                            spacing: { after: 400 }
                        }),
                        // Tech Stack Section
                        new Paragraph({
                            text: "1. Technical Requirements",
                            heading: HeadingLevel.HEADING_2,
                            spacing: { after: 200, before: 200 }
                        }),
                        new Table({
                            width: { size: 100, type: WidthType.PERCENTAGE },
                            rows: [
                                new TableRow({
                                    children: ['Category', 'Technology', 'Description'].map(text =>
                                        new TableCell({
                                            children: [new Paragraph({ text, style: "strong" })],
                                            shading: { fill: "E0E0E0" }
                                        })
                                    )
                                }),
                                ...SOWDataService.getTechStack().map(item =>
                                    new TableRow({
                                        children: [
                                            new TableCell({ children: [new Paragraph(item.Category)] }),
                                            new TableCell({ children: [new Paragraph(item.Technology)] }),
                                            new TableCell({ children: [new Paragraph(item.Description)] }),
                                        ]
                                    })
                                )
                            ]
                        }),

                        // Workflow Section
                        new Paragraph({
                            text: "2. Workflow & Approval Logic",
                            heading: HeadingLevel.HEADING_2,
                            spacing: { after: 200, before: 400 }
                        }),
                        new Table({
                            width: { size: 100, type: WidthType.PERCENTAGE },
                            rows: [
                                new TableRow({
                                    children: ['State', 'Trigger', 'Action', 'Role / Permission'].map(text =>
                                        new TableCell({
                                            children: [new Paragraph({ text, style: "strong" })],
                                            shading: { fill: "E0E0E0" }
                                        })
                                    )
                                }),
                                ...SOWDataService.getWorkflowRules().map(item =>
                                    new TableRow({
                                        children: [
                                            new TableCell({ children: [new Paragraph(item.State)] }),
                                            new TableCell({ children: [new Paragraph(item.Trigger)] }),
                                            new TableCell({ children: [new Paragraph(item.Action)] }),
                                            new TableCell({ children: [new Paragraph(`${item.Role}\n${item.Permissions}`)] }),
                                        ]
                                    })
                                )
                            ]
                        }),

                        // Screens Section
                        new Paragraph({
                            text: "3. Data Dictionary (Schema & Logic)",
                            heading: HeadingLevel.HEADING_2,
                            spacing: { after: 200, before: 400 }
                        }),
                        new Table({
                            width: { size: 100, type: WidthType.PERCENTAGE },
                            rows: [
                                new TableRow({
                                    children: ['Screen', 'Field Label', 'Variable', 'Data Type', 'Val / Logic', 'Target Table'].map(text =>
                                        new TableCell({
                                            children: [new Paragraph({ text, style: "strong", scaling: 80 })],
                                            shading: { fill: "E0E0E0" }
                                        })
                                    )
                                }),
                                ...sowData.map(item =>
                                    new TableRow({
                                        children: [
                                            new TableCell({ children: [new Paragraph(item.screen)] }),
                                            new TableCell({ children: [new Paragraph(item.label)] }),
                                            new TableCell({ children: [new Paragraph(item.variable)] }),
                                            new TableCell({ children: [new Paragraph(item.dataType)] }),
                                            new TableCell({ children: [new Paragraph(item.businessLogic || item.validation)] }),
                                            new TableCell({ children: [new Paragraph(item.targetTable)] }),
                                        ]
                                    })
                                )
                            ]
                        })
                    ]
                }]
            });

            const blob = await Packer.toBlob(doc);
            saveAs(blob, "Detailed_Technical_SOW.docx");

            setStatus('success');
            setMessage('Detailed Word SOW generated successfully!');

        } catch (error) {
            console.error(error);
            setStatus('error');
            setMessage('Failed to generate Word file.');
        } finally {
            setGenerating(false);
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-[9999] flex items-center justify-center p-4 backdrop-blur-sm">
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl max-w-md w-full border border-slate-200 dark:border-slate-700 transform transition-all">
                <div className="flex justify-between items-center p-6 border-b border-slate-100 dark:border-slate-700">
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <FileText className="w-6 h-6 text-indigo-600" />
                        Technical SOW
                    </h3>
                    <button onClick={onClose} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-full transition-colors text-slate-500">
                        <X className="w-5 h-5" />
                    </button>
                </div>
                <div className="p-6 space-y-6">
                    <p className="text-slate-600 dark:text-slate-300">
                        Generate a developer-grade Data Dictionary including database schemas, validation rules, and business logic.
                    </p>
                    <div className="grid grid-cols-2 gap-4">
                        <button onClick={generateExcel} disabled={generating} className={`flex flex-col items-center justify-center p-4 rounded-lg border-2 transition-all ${generating ? 'opacity-50 cursor-not-allowed' : 'hover:border-green-500 hover:bg-green-50 dark:hover:bg-slate-700 border-slate-200 dark:border-slate-600'}`}>
                            <FileSpreadsheet className="w-8 h-8 text-green-600 mb-2" />
                            <span className="font-medium text-slate-700 dark:text-slate-200">Full Excel Map</span>
                        </button>
                        <button onClick={generateWord} disabled={generating} className={`flex flex-col items-center justify-center p-4 rounded-lg border-2 transition-all ${generating ? 'opacity-50 cursor-not-allowed' : 'hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-slate-700 border-slate-200 dark:border-slate-600'}`}>
                            <FileText className="w-8 h-8 text-blue-600 mb-2" />
                            <span className="font-medium text-slate-700 dark:text-slate-200">Word Spec</span>
                        </button>
                    </div>
                    {status !== 'idle' && (
                        <div className={`flex items-center gap-3 p-4 rounded-lg ${status === 'success' ? 'bg-green-50 text-green-700 dark:bg-green-900/20 dark:text-green-400' : 'bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400'}`}>
                            {status === 'success' ? <CheckCircle className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
                            <span className="text-sm font-medium">{message}</span>
                        </div>
                    )}
                </div>
                <div className="p-4 border-t border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/50 rounded-b-xl flex justify-between items-center text-xs text-slate-500 dark:text-slate-400">
                    <span>Includes DB Schema & Rules</span>
                    {generating && <span className="flex items-center gap-2"><Loader2 className="w-3 h-3 animate-spin" /> Processing...</span>}
                </div>
            </div>
        </div>
    );
};
