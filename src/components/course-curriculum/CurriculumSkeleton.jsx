import React from "react";

export default function CurriculumSkeleton() {
  return (
    <div
      style={{ maxWidth: "1440px", margin: "0 auto", padding: "8px 12px 56px" }}
      aria-busy="true"
      aria-label="Loading curriculum"
    >
      {/* Hero Banner Skeleton */}
      <div
        className="animate-pulse"
        style={{
          height: "132px",
          background: "#e2e8f0",
          borderRadius: "22px",
          marginBottom: "32px",
        }}
      />

      {/* Timeline Cards Skeleton */}
      {[0, 1, 2, 3].map((item) => (
        <div
          key={item}
          style={{ display: "flex", gap: "18px", marginBottom: "18px" }}
        >
          <div
            className="animate-pulse"
            style={{
              width: "42px",
              height: "42px",
              borderRadius: "14px",
              background: "#e2e8f0",
              flexShrink: 0,
            }}
          />
          <div
            style={{
              flex: 1,
              height: "82px",
              background: "#f8fafc",
              border: "1px solid #e2e8f0",
              borderRadius: "18px",
              padding: "20px 24px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ width: "65%" }}>
              <div
                className="animate-pulse"
                style={{
                  height: "14px",
                  width: "90px",
                  background: "#e2e8f0",
                  borderRadius: "6px",
                  marginBottom: "10px",
                }}
              />
              <div
                className="animate-pulse"
                style={{
                  height: "18px",
                  width: "80%",
                  background: "#e2e8f0",
                  borderRadius: "6px",
                }}
              />
            </div>
            <div
              className="animate-pulse"
              style={{
                width: "32px",
                height: "32px",
                borderRadius: "10px",
                background: "#e2e8f0",
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
