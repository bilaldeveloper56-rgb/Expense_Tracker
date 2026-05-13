import { useSelector } from "react-redux";

const useChartData = () => {
  const transactions = useSelector(
    (state) => state.transictionlist.transactions,
  );

  let income = 0;
  let expense = 0;

  transactions.forEach((item) => {
    if (item.type === "income") {
      income += Number(item.amount);
    } else {
      expense += Number(item.amount);
    }
  });
  const pieData = [
    { name: "Income", value: income },
    { name: "Expense", value: expense },
  ];

  const barData = [
    { name: "Income", value: income },
    { name: "Expense", value: expense },
  ];



  const lineDataMap = {};

const today = new Date();

// last 30 days initialize
for (let i = 29; i >= 0; i--) {
  const d = new Date();
  d.setDate(today.getDate() - i);

  const key = d.toISOString().split("T")[0];

  lineDataMap[key] = {
    date: key,
    income: 0,
    expense: 0,
  };
}

// fill data
transactions.forEach((item) => {
  const date = item.date;

  if (lineDataMap[date]) {
    if (item.type === "income") {
      lineDataMap[date].income += Number(item.amount);
    } else {
      lineDataMap[date].expense += Number(item.amount);
    }
  }
});

// convert to array
const lineData = Object.values(lineDataMap).map((item) => ({
  ...item,
  date: item.date.slice(5), // MM-DD (clean UI)
}));



  return { pieData, barData, lineData };
};

export default useChartData;
