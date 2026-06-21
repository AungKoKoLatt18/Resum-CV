import { useState } from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";
import Profile from "./Profile";
import Experience from "./Experience";
import Education from "./Education";
import html2canvas from "html2canvas-pro";
import jsPDF from "jspdf";

export default function Resume({ data }) {
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState(null);

  const downloadPDF = async () => {
    setError(null);
    setIsGenerating(true);

    try {
      const element = document.getElementById("resume");

      if (!element) {
        throw new Error("Resume element not found");
      }

      // wait for images to actually finish loading/decoding before snapshotting
      const images = Array.from(element.querySelectorAll("img"));
      await Promise.all(
        images.map((img) =>
          img.complete
            ? Promise.resolve()
            : new Promise((resolve) => {
                img.onload = resolve;
                img.onerror = resolve;
              })
        )
      );
      // small extra buffer for fonts/layout to settle
      await new Promise((resolve) => setTimeout(resolve, 150));

      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        allowTaint: false,
        backgroundColor: "#ffffff",
        logging: false,
      });

      if (!canvas) {
        throw new Error("Canvas not generated");
      }

      const imgData = canvas.toDataURL("image/png");

      // A4 width in mm, content height computed from the ACTUAL canvas aspect ratio
      const pageWidth = 210;
      const pageHeightA4 = 297;
      const imgWidth = pageWidth;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;

      // If content fits on one A4 page, size the PDF page to the content height
      // (no leftover blank space). Only paginate if content is genuinely longer than A4.
      if (imgHeight <= pageHeightA4) {
        const pdf = new jsPDF({
          orientation: "p",
          unit: "mm",
          format: [pageWidth, imgHeight],
        });
        pdf.addImage(imgData, "PNG", 0, 0, imgWidth, imgHeight);
        pdf.save(`${data?.name || "CV"}-Resume.pdf`);
      } else {
        const pdf = new jsPDF("p", "mm", "a4");
        let heightLeft = imgHeight;
        let position = 0;

        pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeightA4;

        while (heightLeft > 0) {
          position -= pageHeightA4;
          pdf.addPage();
          pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
          heightLeft -= pageHeightA4;
        }

        pdf.save(`${data?.name || "CV"}-Resume.pdf`);
      }
    } catch (err) {
      console.error("PDF generation failed:", err);
      setError("Couldn't generate the PDF. Open the browser console (F12) for details.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto bg-white shadow-xl">

      {/* CV CONTENT — only this part gets captured into the PDF */}
      <div
        id="resume"
        className="grid grid-cols-12 bg-white text-black font-sans"
      >
        {/* LEFT SIDEBAR */}
        <div className="col-span-4 bg-gray-50">
          <Sidebar data={data} />
        </div>

        {/* RIGHT CONTENT */}
        <div className="col-span-8 p-10 space-y-6">
          <Header data={data} />

          <div className="border-b pb-4">
            <Profile profile={data.profile} />
          </div>

          <div className="border-b pb-4">
            <Experience experience={data.experience} />
          </div>

          <Education education={data.education} />
        </div>
      </div>

      {/* DOWNLOAD BUTTON — moved OUTSIDE #resume so it never appears in the PDF */}
      <div className="flex flex-col items-center gap-2 py-6">
        <button
          type="button"
          disabled={isGenerating}
          onClick={downloadPDF}
          className="bg-gradient-to-r from-blue-600 to-blue-800 text-white px-6 py-2 rounded-lg shadow-md hover:scale-105 transition disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
        >
          {isGenerating ? "Generating..." : "Download Professional CV (PDF)"}
        </button>

        {error && (
          <p className="text-red-600 text-sm max-w-md text-center">{error}</p>
        )}
      </div>

    </div>
  );
}
