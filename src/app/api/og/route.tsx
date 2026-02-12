import { ImageResponse } from "next/og";
import type { NextRequest } from "next/server";

export const runtime = "edge";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);

  const title = searchParams.get("title") || "AI Tools Hub";
  const subtitle =
    searchParams.get("subtitle") || "Find the perfect AI tools for your profession";
  const type = searchParams.get("type") || "default";
  const tool1 = searchParams.get("tool1");
  const tool2 = searchParams.get("tool2");
  const tool3 = searchParams.get("tool3");
  const rating = searchParams.get("rating");

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#f8fafc",
          backgroundImage:
            "linear-gradient(135deg, #f8fafc 0%, #e2e8f0 50%, #dbeafe 100%)",
        }}
      >
        {/* Background pattern */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            display: "flex",
            opacity: 0.05,
            backgroundImage:
              "radial-gradient(circle at 25px 25px, #1e293b 2px, transparent 0)",
            backgroundSize: "50px 50px",
          }}
        />

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "60px",
            maxWidth: "1100px",
          }}
        >
          {/* Logo */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              marginBottom: "32px",
            }}
          >
            <div
              style={{
                width: "40px",
                height: "40px",
                backgroundColor: "#2563eb",
                borderRadius: "8px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "white",
                fontSize: "24px",
                fontWeight: 700,
              }}
            >
              ⚡
            </div>
            <span
              style={{
                fontSize: "24px",
                fontWeight: 700,
                color: "#1e293b",
              }}
            >
              AI Tools Hub
            </span>
          </div>

          {/* Type badge */}
          {type !== "default" && (
            <div
              style={{
                display: "flex",
                backgroundColor:
                  type === "quiz"
                    ? "#dbeafe"
                    : type === "compare"
                      ? "#f3e8ff"
                      : type === "tool"
                        ? "#dcfce7"
                        : "#fef3c7",
                color:
                  type === "quiz"
                    ? "#1d4ed8"
                    : type === "compare"
                      ? "#7c3aed"
                      : type === "tool"
                        ? "#15803d"
                        : "#a16207",
                padding: "8px 20px",
                borderRadius: "20px",
                fontSize: "18px",
                fontWeight: 600,
                marginBottom: "24px",
              }}
            >
              {type === "quiz"
                ? "🎯 Quiz Result"
                : type === "compare"
                  ? "⚖️ Tool Comparison"
                  : type === "tool"
                    ? "⭐ Tool Review"
                    : "💰 Calculator"}
            </div>
          )}

          {/* Title */}
          <h1
            style={{
              fontSize: type === "default" ? "64px" : "52px",
              fontWeight: 800,
              color: "#0f172a",
              textAlign: "center",
              lineHeight: 1.1,
              margin: 0,
              maxWidth: "900px",
            }}
          >
            {title}
          </h1>

          {/* Subtitle */}
          <p
            style={{
              fontSize: "24px",
              color: "#64748b",
              textAlign: "center",
              marginTop: "16px",
              maxWidth: "700px",
            }}
          >
            {subtitle}
          </p>

          {/* Tool pills for quiz results */}
          {(tool1 || tool2 || tool3) && (
            <div
              style={{
                display: "flex",
                gap: "16px",
                marginTop: "32px",
              }}
            >
              {[tool1, tool2, tool3]
                .filter(Boolean)
                .map((tool, i) => (
                  <div
                    key={i}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                      backgroundColor: "white",
                      padding: "12px 24px",
                      borderRadius: "12px",
                      fontSize: "20px",
                      fontWeight: 600,
                      color: "#1e293b",
                      boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
                    }}
                  >
                    <span style={{ color: "#2563eb" }}>#{i + 1}</span>
                    {tool}
                  </div>
                ))}
            </div>
          )}

          {/* Rating for tool reviews */}
          {rating && (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                marginTop: "24px",
                fontSize: "28px",
                fontWeight: 700,
                color: "#f59e0b",
              }}
            >
              {"★".repeat(Math.floor(parseFloat(rating)))}
              <span style={{ color: "#1e293b", marginLeft: "8px" }}>
                {rating}/5
              </span>
            </div>
          )}
        </div>

        {/* Footer */}
        <div
          style={{
            position: "absolute",
            bottom: "30px",
            display: "flex",
            fontSize: "16px",
            color: "#94a3b8",
          }}
        >
          aitoolshub.com · Honest AI tool reviews
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}
