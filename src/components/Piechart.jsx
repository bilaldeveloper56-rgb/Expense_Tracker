import React from "react";
import { PieChart, Pie, Tooltip, Cell, ResponsiveContainer } from "recharts";
import useChartData from "../customhook/useChartData.js";

const COLORS = ["#22c55e", "#ef4444"]; // green, red

const PieChartComponent = () => {
  const { pieData } = useChartData();

  // If no data, show standard empty display value
  const hasData = pieData.some(d => d.value > 0);
  const displayData = hasData ? pieData : [{ name: "No Data", value: 1 }];
  const displayColors = hasData ? COLORS : ["#e5e7eb"];

  return (
    <div className="w-full flex flex-col p-4 sm:p-6 rounded-xl bg-white h-[350px] sm:h-[400px]">
      <h2 className="text-center font-semibold text-gray-800 text-base mb-1">
        Income vs Expense Distribution
      </h2>
      <p className="text-center text-xs text-gray-400 mb-2">
        Percentage breakdown
      </p>

      <div className="flex-1 w-full min-h-0 relative">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={displayData}
              dataKey="value"
              nameKey="name"
              outerRadius={80}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={hasData ? ({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%` : undefined}
            >
              {displayData.map((entry, index) => (
                <Cell key={index} fill={displayColors[index]} />
              ))}
            </Pie>
            {hasData && <Tooltip formatter={(value) => `Rs ${value}`} />}
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Legend */}
      <div className="flex justify-center gap-6 text-xs text-gray-500 mt-2">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 bg-green-500 rounded-full"></span>
          Income
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 bg-red-500 rounded-full"></span>
          Expense
        </div>
      </div>
    </div>
  );
};

export default PieChartComponent;
