import { jsPDF } from 'jspdf';
import type { CertificateRecord } from '@shared/types';

export function downloadCertificatePdf(cert: CertificateRecord): void {
  const doc = new jsPDF({
    orientation: 'landscape',
    unit: 'pt',
    format: 'a4',
  });

  const width = doc.internal.pageSize.getWidth();
  const height = doc.internal.pageSize.getHeight();

  // Deep Navy background border
  doc.setFillColor(245, 248, 255);
  doc.rect(0, 0, width, height, 'F');

  doc.setDrawColor(16, 24, 43);
  doc.setLineWidth(14);
  doc.rect(24, 24, width - 48, height - 48);

  doc.setDrawColor(255, 181, 71);
  doc.setLineWidth(3);
  doc.rect(40, 40, width - 80, height - 80);

  // Header
  doc.setTextColor(50, 107, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.text('SAHAI SHIKSHA  |  NIRMAN LAB, TERNA ENGINEERING COLLEGE', width / 2, 92, {
    align: 'center',
  });

  doc.setTextColor(16, 24, 43);
  doc.setFontSize(34);
  doc.text('Certificate of Completion', width / 2, 142, { align: 'center' });

  doc.setDrawColor(50, 107, 255);
  doc.setLineWidth(2);
  doc.line(width / 2 - 120, 158, width / 2 + 120, 158);

  // Presented to
  doc.setTextColor(71, 85, 105);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(15);
  doc.text('This certificate is proudly presented to', width / 2, 202, { align: 'center' });

  doc.setTextColor(16, 24, 43);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(30);
  doc.text(cert.learnerName, width / 2, 248, { align: 'center' });

  // Course Info
  doc.setTextColor(71, 85, 105);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(14);
  doc.text('for successfully completing the inclusive learning track', width / 2, 290, {
    align: 'center',
  });

  doc.setTextColor(50, 107, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(22);
  doc.text(cert.courseTitle.en, width / 2, 326, { align: 'center' });

  doc.setTextColor(51, 65, 85);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(12);
  doc.text(cert.achievementSummary, width / 2, 358, { align: 'center' });

  // Footer Metadata
  const formattedDate = new Date(cert.issueDate).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  doc.setTextColor(16, 24, 43);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.text(`Issued On: ${formattedDate}`, 84, 455);
  doc.text(`Certificate ID: ${cert.certificateId}`, 84, 476);

  // Signature area
  doc.setDrawColor(16, 24, 43);
  doc.setLineWidth(1);
  doc.line(width - 290, 450, width - 84, 450);
  doc.setFont('helvetica', 'bold');
  doc.text('SahAI Shiksha Learning Platform', width - 187, 468, { align: 'center' });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(100, 116, 139);
  doc.text('Digital Bharat for Inclusive Learning', width - 187, 484, { align: 'center' });

  // Disclaimer
  doc.setFontSize(9.5);
  doc.setTextColor(100, 116, 139);
  doc.text(
    'Note: Platform-issued completion certificate by SahAI Shiksha Learning Platform. This is not a government-accredited academic qualification.',
    width / 2,
    height - 56,
    { align: 'center' }
  );

  doc.save(`SahAI-Shiksha-Certificate-${cert.certificateId}.pdf`);
}
