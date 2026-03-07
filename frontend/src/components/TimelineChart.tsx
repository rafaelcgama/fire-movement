import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ReferenceLine } from "recharts";
import type { YearlySnapshot } from "../api/client";

interface Props {
    data: YearlySnapshot[];
    magicNumber: number;
}

export function TimelineChart({ data, magicNumber }: Props) {
    // Find where the line crosses the magic number
    const crossoverData = data.find((d) => d.portfolio_value >= magicNumber);

    return (
        <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                <defs>
                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#4f46e5" stopOpacity={0} />
                    </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis
                    dataKey="age"
                    tickLine={false}
                    axisLine={false}
                    tick={{ fill: "#64748b", fontSize: 13, fontWeight: 500 }}
                    tickFormatter={(val) => `Age ${val}`}
                    dy={10}
                />
                <YAxis
                    tickFormatter={(val) => `$${(val / 1000).toFixed(0)}k`}
                    tickLine={false}
                    axisLine={false}
                    tick={{ fill: "#64748b", fontSize: 13, fontWeight: 500 }}
                    width={80}
                />
                <Tooltip
                    formatter={(value: any) => {
                        const formatted = new Intl.NumberFormat('en-US', {
                            style: 'currency',
                            currency: 'USD',
                            maximumFractionDigits: 0
                        }).format(value);
                        return [formatted, "Portfolio Value"];
                    }}
                    labelFormatter={(label) => `Age ${label}`}
                    contentStyle={{
                        borderRadius: "12px",
                        border: "1px solid #e2e8f0",
                        boxShadow: "0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)",
                        backgroundColor: "rgba(255, 255, 255, 0.95)",
                        backdropFilter: "blur(8px)",
                        fontWeight: 600,
                        color: "#0f172a"
                    }}
                />

                <ReferenceLine
                    y={magicNumber}
                    stroke="#10b981"
                    strokeDasharray="4 4"
                    strokeWidth={2}
                    label={{
                        position: "top",
                        value: `Target: $${(magicNumber / 1000).toFixed(0)}k`,
                        fill: "#059669",
                        fontSize: 13,
                        fontWeight: 700
                    }}
                />

                {crossoverData && (
                    <ReferenceLine
                        x={crossoverData.age}
                        stroke="#818cf8"
                        strokeDasharray="4 4"
                    />
                )}

                <Area
                    type="monotone"
                    dataKey="portfolio_value"
                    stroke="#4f46e5"
                    strokeWidth={3}
                    fillOpacity={1}
                    fill="url(#colorValue)"
                    activeDot={{ r: 8, fill: "#4f46e5", stroke: "white", strokeWidth: 3 }}
                />
            </AreaChart>
        </ResponsiveContainer>
    );
}
