import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  Legend,
} from "recharts";
import useChartData from "../customhook/useChartData.js";

const LineChartComponent = () => {
  const { lineData } = useChartData();

  return (
    <div className="w-full flex flex-col p-4 sm:p-6 rounded-xl bg-white h-[350px] sm:h-[400px]">
      <h2 className="text-center font-semibold text-gray-800 text-base mb-1">
        Income vs Expense Trend
      </h2>
      <p className="text-center text-xs text-gray-400 mb-4">
        Last 30 days overview
      </p>

      <div className="flex-1 w-full min-h-0">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={lineData} margin={{ top: 10, right: 10, left: -10, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
            <XAxis dataKey="date" stroke="#888888" fontSize={11} tickLine={false} axisLine={false} />
            <YAxis stroke="#888888" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(v) => `Rs ${v}`} />
            <Tooltip 
              formatter={(value) => `Rs ${value}`}
              contentStyle={{ borderRadius: "8px", border: "1px solid #e5e7eb" }}
            />
            <Legend verticalAlign="bottom" height={36} iconType="circle" fontSize={12} />
            <Line
              type="monotone"
              dataKey="expense"
              name="Expense"
              stroke="#ef4444"
              strokeWidth={2}
              dot={false}
            />
            <Line
              type="monotone"
              dataKey="income"
              name="Income"
              stroke="#22c55e"
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default LineChartComponent;
