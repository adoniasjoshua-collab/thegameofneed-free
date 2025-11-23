function generateSixNeedsPDF() {
  const exportArea = document.getElementById("pdf-export-area");
  if (!exportArea) {
    console.warn("PDF export area missing");
    return;
  }

  const downloadButton = document.getElementById("download-pdf-btn");
  const originalButtonText = downloadButton?.innerHTML ?? "";
  if (downloadButton) {
    downloadButton.innerHTML = "Gerando PDF...";
    downloadButton.disabled = true;
  }

  html2canvas(exportArea, {
    scale: 2,
    useCORS: true,
    allowTaint: true,
    logging: false,
    windowWidth: exportArea.scrollWidth
  })
    .then(canvas => {
      const { jsPDF } = window.jspdf;
      const pdf = new jsPDF("p", "mm", "a4");
      const pageMargin = 15;
      const printableWidth = pdf.internal.pageSize.getWidth() - pageMargin * 2;
      const printableHeight = pdf.internal.pageSize.getHeight() - pageMargin * 2;
      const imgData = canvas.toDataURL("image/png");
      const imgHeight = (canvas.height * printableWidth) / canvas.width;

      let remainingHeight = imgHeight;
      let verticalOffset = 0;

      pdf.addImage(imgData, "PNG", pageMargin, pageMargin, printableWidth, imgHeight);
      remainingHeight -= printableHeight;
      verticalOffset -= printableHeight;

      while (remainingHeight > 0) {
        pdf.addPage();
        pdf.addImage(imgData, "PNG", pageMargin, pageMargin + verticalOffset, printableWidth, imgHeight);
        remainingHeight -= printableHeight;
        verticalOffset -= printableHeight;
      }

      const user = JSON.parse(localStorage.getItem("currentUser")) || {};
      const safeName = user.name
        ? user.name
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/(^-+|-+$)/g, "")
        : "six-needs-report";

      pdf.save(`${safeName}.pdf`);
    })
    .catch(error => {
      console.error("Erro ao gerar PDF:", error);
    })
    .finally(() => {
      if (downloadButton) {
        downloadButton.innerHTML = originalButtonText;
        downloadButton.disabled = false;
      }
    });
}

window.generateSixNeedsPDF = generateSixNeedsPDF;
