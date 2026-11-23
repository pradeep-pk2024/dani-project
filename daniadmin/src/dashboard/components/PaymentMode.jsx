import React from "react";
import { Paper } from "@mui/material";

// Math helper functions lines aur slices draw karne ke liye
const polarToCartesian = (centerX, centerY, radius, angleInDegrees) => {
    const angleInRadians = (angleInDegrees - 90) * Math.PI / 180.0;
    return {
        x: centerX + (radius * Math.cos(angleInRadians)),
        y: centerY + (radius * Math.sin(angleInRadians))
    };
};

export default function PaymentMode() {
    // Aapke 3 options
    const paymentData = [
        { label: "Cash", value: 45, amount: "₹ 23.04M", color: "#2b7fff" },
        { label: "UPI-Payment", value: 35, amount: "₹ 17.92M", color: "#1a237e" },
        { label: "Cart-Payment", value: 20, amount: "₹ 10.24M", color: "#ff7043" },
    ];

    const totalAmount = "₹ 51.2M";
    const totalValue = paymentData.reduce((acc, item) => acc + item.value, 0);

    // Chart dimensions
    const width = 380;
    const height = 220;
    const centerX = 170; // Center thoda left kiya taaki right side me list fit ho jaye
    const centerY = 110;
    const outerRadius = 65;
    const innerRadius = 40;

    let startAngle = 0;

    return (
        <Paper
            elevation={3}
            className="dd-panel"
            style={{
                height: "100%",
                padding: "15px",
                display: "flex",
                flexDirection: "column",
                overflow: "hidden"
            }}
        >
            <div className="dd-panel-heading" style={{ marginBottom: "5px" }}>
                <h3 style={{ fontSize: "16px", color: "#333", fontWeight: "bold", margin: 0 }}>Payment Mode</h3>
            </div>

            <div style={{ display: "flex", alignItems: "center", flex: 1, position: "relative" }}>

                {/* SVG Chart Container */}
                <svg viewBox={`0 0 ${width} ${height}`} style={{ width: "70%", height: "100%", overflow: "visible" }}>
                    {paymentData.map((item, index) => {
                        const percent = item.value / totalValue;
                        const angle = percent * 360;
                        const endAngle = startAngle + angle;

                        // Donut Slice Path
                        const outerStart = polarToCartesian(centerX, centerY, outerRadius, startAngle);
                        const outerEnd = polarToCartesian(centerX, centerY, outerRadius, endAngle);
                        const innerStart = polarToCartesian(centerX, centerY, innerRadius, endAngle);
                        const innerEnd = polarToCartesian(centerX, centerY, innerRadius, startAngle);
                        const largeArcFlag = angle <= 180 ? "0" : "1";

                        const pathData = [
                            "M", outerStart.x, outerStart.y,
                            "A", outerRadius, outerRadius, 0, largeArcFlag, 1, outerEnd.x, outerEnd.y,
                            "L", innerStart.x, innerStart.y,
                            "A", innerRadius, innerRadius, 0, largeArcFlag, 0, innerEnd.x, innerEnd.y,
                            "Z"
                        ].join(" ");

                        // Line aur Text position nikalne ke liye (Center se bahar ki taraf)
                        const midAngle = startAngle + angle / 2;
                        const lineStart = polarToCartesian(centerX, centerY, outerRadius + 2, midAngle);
                        const lineEnd = polarToCartesian(centerX, centerY, outerRadius + 25, midAngle);

                        const isRightSide = midAngle < 180;
                        const textAnchor = isRightSide ? "start" : "end";
                        const textX = isRightSide ? lineEnd.x + 5 : lineEnd.x - 5;

                        startAngle = endAngle;

                        return (
                            <g key={index}>
                                {/* Donut Slice */}
                                <path d={pathData} fill={item.color} stroke="white" strokeWidth="2" />

                                {/* Label Line */}
                                <polyline
                                    points={`${lineStart.x},${lineStart.y} ${lineEnd.x},${lineEnd.y}`}
                                    fill="none"
                                    stroke="#94a3b8"
                                    strokeWidth="1.5"
                                />

                                {/* Label Text (Name and Amount) */}
                                <text x={textX} y={lineEnd.y - 2} textAnchor={textAnchor} fontSize="11" fontWeight="bold" fill="#1e293b">
                                    {item.label}
                                </text>
                                <text x={textX} y={lineEnd.y + 12} textAnchor={textAnchor} fontSize="10" fill="#64748b">
                                    {item.amount}
                                </text>
                            </g>
                        );
                    })}

                    {/* Center Text (Total Amount) */}
                    <text x={centerX} y={centerY + 5} textAnchor="middle" fontSize="20" fontWeight="800" fill="#000">
                        {totalAmount}
                    </text>
                </svg>

                {/* Legend (Right side list) */}
                <div style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "15px",
                    paddingLeft: "20px"
                }}>
                    {paymentData.map((item, index) => (
                        <div key={index} style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "13px" }}>
                            <span style={{ width: "10px", height: "10px", borderRadius: "50%", backgroundColor: item.color }}></span>
                            <span style={{ color: "#333", fontWeight: 600 }}>{item.label}</span>
                        </div>
                    ))}
                </div>

            </div>
        </Paper>
    );
}