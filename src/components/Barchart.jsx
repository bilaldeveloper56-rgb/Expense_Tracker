import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
import useChartData from "../customhook/useChartData.js";

const BarchartComponent = () => {
  const { barData } = useChartData();

  return (
    <div className="w-full flex flex-col p-4 sm:p-6 rounded-lg bg-white h-[350px] sm:h-[400px]">
      <h2 className="text-center font-semibold text-gray-800 text-base">Income vs Expense</h2>
      <p className="text-center text-xs text-gray-400 mb-4">
        Comparison overview
      </p>
      <div className="flex-1 w-full min-h-0">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={barData}
            margin={{ top: 10, right: 10, left: -10, bottom: 10 }}
          >
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
            <XAxis
              dataKey="name"
              stroke="#888888"
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              stroke="#888888"
              fontSize={12}
              tickLine={false}
              axisLine={false}
              tickFormatter={(value) => `Rs ${value}`}
            />
            <Tooltip 
              formatter={(value) => [`Rs ${value}`, "Amount"]}
              contentStyle={{ borderRadius: "8px", border: "1px solid #e5e7eb" }}
            />
            <Bar dataKey="value" fill="#3b82f6" barSize={40} radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default BarchartComponent;
