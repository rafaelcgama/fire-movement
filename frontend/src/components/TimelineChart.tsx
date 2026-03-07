import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ReferenceLine } from "recharts";
import type { YearlySnapshot } from "../api/client";

interface Props {
    data: YearlySnapshot[];
    magicNumber: number;
}

export function TimelineChart({ data, magicNumber }: Props) {
    // Find where the line crosses the magic number
    const crossoverData = data.find((d) => d.portfolio_value >= magicNumber);

    return (
        <div className="h-80 w-full mt-6">
            <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                    <XAxis
                        dataKey="age"
                        tickLine={false}
                        axisLine={false}
                        tick={{ fill: "#64748b" }}
                        tickFormatter={(val) => `Age ${val}`}
                    />
                    <YAxis
                        tickFormatter={(val) => `$${(val / 1000).toFixed(0)}k`}
                        tickLine={false}
                        axisLine={false}
                        tick={{ fill: "#64748b" }}
                        width={80}
                    />
                    <Tooltip
                        formatter={(value: any) => [`$${Number(value).toLocaleString()}`, "Portfolio"]}
                        labelFormatter={(label) => `Age ${label}`}
                        contentStyle={{ borderRadius: "8px", border: "none", boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)" }}
                    />

                    <ReferenceLine
                        y={magicNumber}
                        stroke="#10b981"
                        strokeDasharray="3 3"
                        label={{ position: "top", value: `Magic Number: $${(magicNumber / 1000).toFixed(0)}k`, fill: "#10b981", fontSize: 12 }}
                    />

                    {crossoverData && (
                        <ReferenceLine
                            x={crossoverData.age}
                            stroke="#3b82f6"
                            strokeDasharray="3 3"
                        />
                    )}

                    <Line
                        type="monotone"
                        dataKey="portfolio_value"
                        stroke="#3b82f6"
                        strokeWidth={3}
                        dot={false}
                        activeDot={{ r: 6, fill: "#2563eb", stroke: "white", strokeWidth: 2 }}
                    />
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
}
