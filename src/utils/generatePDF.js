// src/utils/generatePDF.js
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

// If returnBlob = true, returns Blob; otherwise saves PDF directly
export async function generatePDF(element, fileName, returnBlob = false) {
  const canvas = await html2canvas(element, { scale: 3 });
  const imgData = canvas.toDataURL("image/png");
  const pdf = new jsPDF("landscape", "px", [canvas.width, canvas.height]);
  pdf.addImage(imgData, "PNG", 0, 0, canvas.width, canvas.height);

  if (returnBlob) {
    return pdf.output("blob");
  } else {
    pdf.save(`${fileName}.pdf`);
  }
}
