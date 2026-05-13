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
    <div className="w-full flex justify-center p-6 rounded-lg">
      <div className="w-full max-w-[900px] h-[400px] bg-white p-4 rounded shadow">
        <h2 className="text-center font-semibold mb-4">
          Income vs Expense Trend
        </h2>

        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={lineData}>
            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip formatter={(value) => `Rs ${value}`} />

            <Legend />

            {/* Expense Line */}
            <Line
              type="monotone"
              dataKey="expense"
              stroke="#ef4444"
              strokeWidth={2}
              dot={false}
            />

            {/* Income Line */}
            <Line
              type="monotone"
              dataKey="income"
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
