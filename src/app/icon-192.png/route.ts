import React from "react";
import { ImageResponse } from "next/og";

export async function GET() {
  return new ImageResponse(
    React.createElement(
      "div",
      {
        style: {
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#059669",
          color: "#ffffff",
          fontSize: 112,
          fontWeight: 900,
          borderRadius: 36,
        },
      },
      "H"
    ),
    { width: 192, height: 192 }
  );
}