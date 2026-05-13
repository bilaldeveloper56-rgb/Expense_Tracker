import React from "react";
import { PieChart, Pie, Tooltip, Cell, ResponsiveContainer } from "recharts";
import useChartData from "../customhook/useChartData.js";
// import useChartData from "./useChartData";

const COLORS = ["#16a34a", "#dc2626"]; // green, red

const PieChartComponent = () => {
  const { pieData } = useChartData();

  return (
    <div className="w-full flex justify-center items-center p-6 rounded-lg">
      <div className="w-full max-w-[500px] h-[350px] bg-white p-4 rounded shadow">
        <h2 className="text-center font-semibold">
          Income vs Expense Distribution
        </h2>

        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={pieData}
              dataKey="value"
              nameKey="name"
              outerRadius={100}
              label
            >
              {pieData.map((entry, index) => (
                <Cell key={index} fill={COLORS[index]} />
              ))}
            </Pie>

            <Tooltip />
          </PieChart>
        </ResponsiveContainer>

        {/* Legend */}
        <div className="flex justify-center gap-6 text-sm">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 bg-green-600 rounded-full"></span>
            Income
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 bg-red-600 rounded-full"></span>
            Expense
          </div>
        </div>
      </div>
    </div>
  );
};

export default PieChartComponent;
