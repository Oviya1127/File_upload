import React, { useState } from "react";
import { FiFileText, FiFile, FiImage, FiDownload } from "react-icons/fi";

export default function FileHandlerApp() {
  const [files, setFiles] = useState([]);

  const handleFileChange = (e) => {
    const selectedFiles = Array.from(e.target.files);
    const newFiles = selectedFiles.map((file) => ({
      file,
      url: URL.createObjectURL(file),
    }));
    setFiles([...files, ...newFiles]);
  };

  const handleDownload = (fileObj) => {
    const link = document.createElement("a");
    link.href = fileObj.url;
    link.download = fileObj.file.name;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const getFileIcon = (file) => {
    if (file.type.startsWith("image/")) return <FiImage style={{ fontSize: 32, color: "#3498db", marginBottom: 10 }} />;
    if (file.type === "application/pdf") return <FiFileText style={{ fontSize: 32, color: "#e74c3c", marginBottom: 10 }} />;
    if (file.type.startsWith("text/")) return <FiFileText style={{ fontSize: 32, color: "#2ecc71", marginBottom: 10 }} />;
    return <FiFile style={{ fontSize: 32, color: "#95a5a6", marginBottom: 10 }} />;
  };

  return (
    <div style={{ minHeight: "100vh", background: "#f0f0f0", padding: 20, textAlign: "center", fontFamily: "Arial, sans-serif" }}>
      <h1 style={{ fontSize: 28, marginBottom: 20 }}>📂 File Viewer & Downloader</h1>

      <input
        type="file"
        multiple
        onChange={handleFileChange}
        style={{
          padding: 12,
          border: "2px dashed #999",
          borderRadius: 12,
          width: 300,
          cursor: "pointer",
          marginBottom: 30,
        }}
      />

      <div style={{ display: "flex", flexWrap: "wrap", gap: 20, justifyContent: "center" }}>
        {files.map((fileObj, index) => (
          <div
            key={index}
            style={{
              background: "white",
              padding: 15,
              borderRadius: 20,
              boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
              maxWidth: 250,
              textAlign: "center",
              transition: "transform 0.2s, box-shadow 0.2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-5px)";
              e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,0,0,0.2)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 4px 10px rgba(0,0,0,0.1)";
            }}
          >
            {getFileIcon(fileObj.file)}
            <p style={{ fontWeight: "bold", fontSize: 14, marginBottom: 10, wordBreak: "break-word" }}>{fileObj.file.name}</p>

            {/* Previews */}
            {fileObj.file.type.startsWith("image/") && (
              <img
                src={fileObj.url}
                alt="preview"
                style={{ maxWidth: "100%", height: "auto", borderRadius: 12, marginBottom: 10 }}
              />
            )}

            {fileObj.file.type === "application/pdf" && (
              <iframe
                src={fileObj.url}
                title="pdf preview"
                style={{ width: "100%", height: 160, border: "1px solid #ccc", borderRadius: 12, marginBottom: 10 }}
              />
            )}

            {fileObj.file.type.startsWith("text/") && (
              <iframe
                src={fileObj.url}
                title="text preview"
                style={{ width: "100%", height: 100, border: "1px solid #ccc", borderRadius: 12, marginBottom: 10 }}
              />
            )}

            <button
              onClick={() => handleDownload(fileObj)}
              style={{
                backgroundColor: "#3498db",
                color: "white",
                border: "none",
                padding: "8px 12px",
                borderRadius: 12,
                cursor: "pointer",
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                fontWeight: "bold",
              }}
            >
              <FiDownload /> Download
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
