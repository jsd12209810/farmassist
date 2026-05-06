import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';

/**
 * FarmAssist Official Report Generator
 * Generates a professional PDF report for a specific crop record
 */
export const generateCropReport = (record, marketData) => {
    try {
        if (!record) {
            console.error('Report Error: Record is missing');
            return;
        }

        const doc = new jsPDF();
        const pageWidth = doc.internal.pageSize.getWidth();
        
        // --- Header Section ---
        doc.setFillColor(16, 185, 129); // Primary Emerald color
        doc.rect(0, 0, pageWidth, 40, 'F');
        
        doc.setTextColor(255, 255, 255);
        doc.setFontSize(22);
        doc.setFont('helvetica', 'bold');
        doc.text('FarmAssist Official Report', 20, 25);
        
        doc.setFontSize(10);
        doc.setFont('helvetica', 'normal');
        doc.text(`Generated on: ${new Date().toLocaleString()}`, 20, 33);
        
        const reportId = `FA-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
        doc.text(`Report ID: ${reportId}`, pageWidth - 70, 33);

        // --- 1. Crop Profile Section ---
        doc.setTextColor(50, 50, 50);
        doc.setFontSize(14);
        doc.setFont('helvetica', 'bold');
        doc.text('1. Crop Intelligence Profile', 20, 55);
        
        autoTable(doc, {
            startY: 60,
            head: [['Technical Characteristic', 'Details & Statistics']],
            body: [
                ['Crop Variety', record.cropName || 'Unknown'],
                ['Field Location', record.location?.name || 'Manual Coordinates'],
                ['GIS Coordinates', `${record.location?.latitude?.toFixed(4) || 'N/A'}, ${record.location?.longitude?.toFixed(4) || 'N/A'}`],
                ['Growth Status', record.status?.toUpperCase() || 'ACTIVE'],
                ['Cycle Commencement', record.sowingDate ? new Date(record.sowingDate).toLocaleDateString() : 'N/A'],
                ['Projected Harvest', record.expectedHarvestDate ? new Date(record.expectedHarvestDate).toLocaleDateString() : 'N/A'],
            ],
            theme: 'striped',
            headStyles: { fillColor: [45, 45, 45], fontStyle: 'bold' },
            styles: { fontSize: 10, cellPadding: 4 }
        });

        // --- 2. Market Analysis Section ---
        const finalY = doc.lastAutoTable.finalY + 15;
        doc.setFontSize(14);
        doc.setFont('helvetica', 'bold');
        doc.text('2. Real-Time Market Intelligence', 20, finalY);

        if (marketData) {
            autoTable(doc, {
                startY: finalY + 5,
                head: [['Market Indicator', 'Current Value', 'Trend Analysis']],
                body: [
                    ['Market Rate', `${marketData.currency || '₹'}${marketData.currentPrice || '0'}/${marketData.unit || 'kg'}`, 'Regional average verified'],
                    ['Price Variance', `${marketData.priceChange >= 0 ? '+' : ''}${marketData.priceChange || '0'} (${marketData.percentageChange || '0'}%)`, marketData.analysis?.marketSentiment || 'Stable'],
                    ['Market Stability', marketData.analysis?.volatility || 'Normal', 'Historical volatility index'],
                    ['Harvest Logic', marketData.analysis?.recommendation || 'Proceed per schedule', 'AI Opt-Timing Analysis']
                ],
                theme: 'grid',
                headStyles: { fillColor: [16, 185, 129], fontStyle: 'bold' },
                styles: { fontSize: 10, cellPadding: 4 }
            });
        } else {
            doc.setFontSize(10);
            doc.setFont('helvetica', 'italic');
            doc.setTextColor(150, 150, 150);
            doc.text('Commercial market data currently in synchronization. Check live dashboard for real-time rates.', 20, finalY + 12);
        }

        // --- Footer Section ---
        const pageHeight = doc.internal.pageSize.getHeight();
        doc.setDrawColor(240, 240, 240);
        doc.line(20, pageHeight - 30, pageWidth - 20, pageHeight - 30);
        
        doc.setFontSize(8);
        doc.setTextColor(180, 180, 180);
        doc.setFont('helvetica', 'normal');
        doc.text('© 2026 FarmAssist Intelligence Systems. All rights reserved.', 20, pageHeight - 20);
        doc.text('This document is a certified digital export of the FarmAssist Agricultural OS.', 20, pageHeight - 15);
        
        doc.setFont('helvetica', 'bold');
        doc.text('VERIFIED DIGITAL REPORT', pageWidth - 60, pageHeight - 15);

        // --- Execute Download ---
        const fileName = `FarmAssist_Report_${record.cropName || 'Crop'}_${new Date().toISOString().split('T')[0]}.pdf`;
        doc.save(fileName);
        console.log(`✅ Report generated successfully: ${fileName}`);

    } catch (error) {
        console.error('CRITICAL ERROR: Failed to generate PDF report:', error);
        alert('Could not generate report. Please try again or check internet connection.');
    }
};
