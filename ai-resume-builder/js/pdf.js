/* ═══════════════════════════════════════════════════════════
   ResuMatee AI — PDF Generator (uses html2pdf.js)
   ═══════════════════════════════════════════════════════════ */

function downloadPDF() {
  const element = document.getElementById('resumePreview');
  const name = resumeData.fullName || 'Resume';

  showToast('Generating PDF... please wait.');

  // Temporarily adjust wrapper to ensure it renders completely
  const wrapper = document.querySelector('.resume-preview-wrapper');
  const oldOverflow = wrapper.style.overflow;
  const oldMaxHeight = wrapper.style.maxHeight;
  wrapper.style.overflow = 'visible';
  wrapper.style.maxHeight = 'none';

  const opt = {
    margin:       0,
    filename:     `${name.replace(/\s+/g, '_')}_Resume.pdf`,
    image:        { type: 'jpeg', quality: 0.98 },
    html2canvas:  { 
      scale: 2, 
      useCORS: true, 
      letterRendering: true,
      scrollY: 0,
      scrollX: 0
    },
    jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' },
    pagebreak:    { mode: ['avoid-all', 'css', 'legacy'] }
  };

  html2pdf().set(opt).from(element).save().then(() => {
    // Restore styling
    wrapper.style.overflow = oldOverflow;
    wrapper.style.maxHeight = oldMaxHeight;
    showToast('PDF downloaded successfully!');
  }).catch(err => {
    console.error('PDF generation error:', err);
    wrapper.style.overflow = oldOverflow;
    wrapper.style.maxHeight = oldMaxHeight;
    showToast('PDF generation failed. Please try again.');
  });
}
