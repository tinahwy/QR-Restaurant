
import React, { useState } from "react";
import { QRCodeSVG } from "qrcode.react";

export default function QRCodeGenerator() {
  const [tableNumber, setTableNumber] = useState("1");

  // Automatically use the current URL
  const menuUrl =
    window.location.origin + "/?table=" + tableNumber;

  // Download the QRcode file.
  function downloadQR() {
    const svg = document.getElementById("qr-code");
    if (!svg) return;

    const data = new XMLSerializer().serializeToString(svg);
    const blob = new Blob([data], {
      type: "image/svg+xml;charset=utf-8"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `Table_${tableNumber}_QR.svg`;
    link.click();

    URL.revokeObjectURL(url);
  }

  const validTable =
    /^\d+$/.test(tableNumber) && Number(tableNumber) > 0;

  return (
    <div style={{
      maxWidth: "500px",
      margin: "50px auto",
      padding: "30px",
      textAlign: "center",
      border: "1px solid #ddd",
      borderRadius: "12px",
      fontFamily: "Arial"
    }}>
      <h1>Restaurant QR Generator</h1>

      <p>Enter Table Number:</p>

      <input
        type="number"
        min="1"
        value={tableNumber}
        onChange={(e) => setTableNumber(e.target.value)}
        style={{
          padding: "10px",
          width: "100px",
          fontSize: "18px"
        }}
      />

      {validTable && (
        <>
          <h2>Table {tableNumber}</h2>

          <div style={{ margin: "25px" }}>
            <QRCodeSVG
              id="qr-code"
              value={menuUrl}
              size={220}
              level="H"
              marginSize={4}
            />
          </div>

          <p style={{ overflowWrap: "anywhere" }}>
            {menuUrl}
          </p>

          <button onClick={downloadQR}>
            Download QR Code
          </button>
        </>
      )}
    </div>
  );
}
