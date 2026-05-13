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
// import useChartData from "./useChartData";

const BarchartComponent = () => {
  const { barData } = useChartData();

  return (
    <div className="w-full flex justify-center items-center p-6 rounded-lg">
      <div className="w-full max-w-[600px] h-[400px] bg-white rounded shadow">
        <h2 className="text-center font-semibold mb-1">Income vs Expense</h2>
        <p className="text-center text-sm text-gray-500 ">
          Comparison overview
        </p>
        <ResponsiveContainer
          width="80%"
          height="100%"
          className={"py-10 px-10"}
        >
          <BarChart
            data={barData}
            margin={{ top: 2, right: 2, left: 1, bottom: 20 }}
          >
            <CartesianGrid strokeDasharray="3 3" />

            <XAxis
              dataKey="name"
              label={{
                value: "Category",
                position: "insideBottom",
                offset: -5,
              }}
            />

            <YAxis
              label={{ value: "Amount", angle: -90, position: "insideLeft" }}
            />

            <Tooltip />

            <Bar dataKey="value" fill="#1d4ed8" barSize={40} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default BarchartComponent;
