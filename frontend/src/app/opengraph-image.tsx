import { ImageResponse } from "next/og";

export const alt = "SWAPNIL.EXE — Swapnil Mukherjee, Backend Developer / Software Engineer";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

const pixelRows = [
  ["", "", "cream", "cream", "cream", "", ""],
  ["", "cream", "moss", "cream", "cream", "cream", ""],
  ["cream", "cream", "moss", "moss", "cream", "cream", "cream"],
  ["", "cream", "cream", "cream", "moss", "cream", ""],
  ["", "", "cream", "", "", "cream", ""],
  ["", "moss", "", "", "moss", "", ""],
  ["moss", "moss", "", "", "moss", "moss", "moss"],
];

const pixelColors: Record<string, string> = {
  cream: "#e8e1cf",
  moss: "#82916b",
};

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        padding: 40,
        backgroundColor: "#20251f",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          flex: 1,
          alignItems: "center",
          border: "2px solid #3b4438",
          padding: "48px 56px",
        }}
      >
        <div
          style={{
            display: "flex",
            flex: 1,
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              display: "flex",
              color: "#c9b991",
              fontFamily: "monospace",
              fontSize: 18,
              letterSpacing: 4,
            }}
          >
            PLAYER ONE / PORTFOLIO WORLD
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 28,
              color: "#e8e1cf",
              fontFamily: "monospace",
              fontSize: 72,
              fontWeight: 700,
              letterSpacing: 2,
            }}
          >
            SWAPNIL.EXE
          </div>
          <div
            style={{
              display: "flex",
              width: 88,
              height: 6,
              marginTop: 22,
              backgroundColor: "#82916b",
            }}
          />
          <div
            style={{
              display: "flex",
              marginTop: 26,
              color: "#e8e1cf",
              fontSize: 38,
              fontWeight: 600,
            }}
          >
            Swapnil Mukherjee
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 14,
              color: "#c9b991",
              fontFamily: "monospace",
              fontSize: 22,
            }}
          >
            Backend Developer / Software Engineer
          </div>
        </div>
        <div
          style={{
            display: "flex",
            width: 250,
            height: 300,
            alignItems: "center",
            justifyContent: "center",
            marginLeft: 40,
            borderLeft: "1px solid #665b49",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {pixelRows.map((row, rowIndex) => (
              <div key={rowIndex} style={{ display: "flex", gap: 8 }}>
                {row.map((color, columnIndex) => (
                  <div
                    key={`${rowIndex}-${columnIndex}`}
                    style={{
                      width: 24,
                      height: 24,
                      backgroundColor: pixelColors[color] ?? "transparent",
                    }}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>,
    size,
  );
}
