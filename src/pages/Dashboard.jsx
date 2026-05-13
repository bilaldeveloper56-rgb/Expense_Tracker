import { useEffect, useState } from "react";
import TransactionForm from "../components/TransactionForm";
import Header from "./Header";
import { LiaEdit } from "react-icons/lia";
import { AiTwotoneDelete } from "react-icons/ai";
import { useDispatch, useSelector } from "react-redux";
import { deleteTransaction } from "../components/ReduxTooklit";
import { useNavigate } from "react-router-dom";
import { PieChart } from "recharts";
import PieChartComponent from "../components/Piechart";
import BarchartComponent from "../components/Barchart";
import LineChartComponent from "../components/LineChart";
function Dashboard({ editItem, setEditItem, editing, setEditing }) {
  const [showForm, setShowForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedType, setSelectedType] = useState("All");
  const [sortBy, setSortBy] = useState("newest");
  const navigate = useNavigate();
  const transactionmap = useSelector(
    (state) => state.transictionlist.transactions,
  );
  const filteredTransactions = transactionmap.filter((transaction) => {
    const matchsearch =
      transaction.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      transaction.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      transaction.type.toLowerCase().includes(searchTerm.toLowerCase());
    const matchCategory =
      selectedCategory === "All" || transaction.category === selectedCategory;

    const matchType =
      selectedType === "All" || transaction.type === selectedType;

    return matchsearch && matchCategory && matchType;
  });
  let sortedTransactions = [...filteredTransactions].sort((a, b) => {
    if (sortBy === "newest") {
      return new Date(b.date) - new Date(a.date);
    }

    if (sortBy === "oldest") {
      return new Date(a.date) - new Date(b.date);
    }

    if (sortBy === "high") {
      return b.amount - a.amount;
    }

    if (sortBy === "low") {
      return a.amount - b.amount;
    }

    return 0;
  });

  const getTotalIncome = () => {
    return transactionmap
      .filter((t) => t.type === "income")
      .reduce((sum, t) => sum + Number(t.amount), 0);
  };

  const getTotalExpense = () => {
    return transactionmap
      .filter((t) => t.type === "expense")
      .reduce((sum, t) => sum + Number(t.amount), 0);
  };

  const getBalance = () => {
    return getTotalIncome() - getTotalExpense();
  };
  const dispatch = useDispatch();
  useEffect(() => {
    localStorage.setItem("transactionskey", JSON.stringify(transactionmap));
  }, [transactionmap]);
  return (
    <div className="min-h-screen bg-gray-100 ">
      <Header />
        
   
      <div className="flex gap-10">
    <PieChartComponent/>
    <BarchartComponent/>
      </div>
      <LineChartComponent/>
      <div className="p-4 space-y-4">
        {/* Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white p-4 rounded-xl shadow border">
            <p className="text-sm text-gray-500">Total Balance</p>
            <h2 className="text-lg font-bold">{getBalance()}</h2>
          </div>

          <div className="bg-white p-4 rounded-xl shadow border">
            <p className="text-sm text-gray-500">Income</p>
            <h2 className="text-lg font-bold text-green-600">
              {getTotalIncome()}
            </h2>
          </div>

          <div className="bg-white p-4 rounded-xl shadow border">
            <p className="text-sm text-gray-500">Expenses</p>
            <h2 className="text-lg font-bold text-red-600">
              {getTotalExpense()}{" "}
            </h2>
          </div>
        </div>
  
        {/* Placeholder */}
        <div className="bg-white p-5 rounded-xl border shadow">
          <h2 className="text-2xl font-bold mb-4 text-center">
            Transaction List
          </h2>
          <div className="flex items-center justify-evenly gap-5 mb-3">
            <input
              type="search"
              onChange={(e) => setSearchTerm(e.target.value)}
              className="border border-gray-400 px-10 py-2  outline-none rounded"
              placeholder="Search"
            />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="border border-gray-300 px-4 py-2 rounded-lg outline-none focus:ring-2 focus:ring-blue-400"
            >
              <option value="All">All Categories</option>
              <option value="Food & Dining">Food & Dining</option>
              <option value="Transportation">Transportation</option>
              <option value="Shopping">Shopping</option>
              <option value="Entertainment">Entertainment</option>
              <option value="Bills & Utilities">Bills & Utilities</option>
              <option value="Healthcare">Healthcare</option>
              <option value="Education">Education</option>
              <option value="Income">Income</option>
            </select>
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="border border-gray-300 px-4 py-2 rounded-lg outline-none focus:ring-2 focus:ring-green-400"
            >
              <option value="All">All Types</option>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="border border-gray-300 px-4 py-2 rounded-lg outline-none focus:ring-2 focus:ring-purple-400"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="high">Amount High → Low</option>
              <option value="low">Amount Low → High</option>
            </select>
          </div>
          <table className="w-full flex flex-col gap-4">
            <tr className="flex justify-around gap-20 font-bold text-xl">
              <th>Title</th>
              <th>Amount</th>
              <th>Category</th>
              <th>Date</th>
              <th>Type</th>
              <th>Change</th>
            </tr>
            {sortedTransactions.map((item) => (
              // <div className="bg-white p-5 rounded-2xl shadow ">
              <tr className="border-b flex justify-around gap-30" key={item.id}>
                <td>{item.title}</td>
                <td>{item.amount}</td>
                <td>{item.category}</td>
                <td>{item.date}</td>
                <td>{item.type}</td>
                <div className="text-2xl flex gap-1">
                  <button className="cursor-pointer">
                    <LiaEdit
                      onClick={() => {
                        setEditItem(item);
                        setEditing(true);
                        setShowForm(true);
                      }}
                    />
                  </button>
                  <button className="cursor-pointer">
                    <AiTwotoneDelete
                      onClick={() => {
                        alert(
                          "Are you sure you want to delete this transaction?",
                        );
                        dispatch(deleteTransaction(item.id));
                      }}
                    />
                  </button>
                </div>
              </tr>
              // </div>
            ))}
          </table>
        </div>
      </div>
      <div className="flex items-center justify-center m-4">

       <button
        onClick={() => setShowForm(true)}
        className=" bg-blue-600 rounded px-3 py-2 m-2 flex items-center  cursor-pointer text-white "
      >
        Transaction Form
      </button> 
      </div>
      {showForm && (
        <div className="fixed  top-0 left-20 bg-gray/200 backdrop-blur-sm bg-blend-color-burn w-screen h-screen justify-center items-center flex">
          <TransactionForm
            editItem={editItem}
            setEditItem={setEditItem}
            editing={editing}
            setEditing={setEditing}
            formhide={() => setShowForm(false)}
          />
        </div>
      )}
    </div>
  );
}
export default Dashboard;
