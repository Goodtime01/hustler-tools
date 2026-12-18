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
          fontSize: 300,
          fontWeight: 900,
          borderRadius: 96,
        },
      },
      "H"
    ),
    { width: 512, height: 512 }
  );
}