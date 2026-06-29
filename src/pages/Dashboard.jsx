import { useEffect, useState } from "react";
import TransactionForm from "../components/TransactionForm";
import Header from "./Header";
import { LiaEdit } from "react-icons/lia";
import { AiTwotoneDelete } from "react-icons/ai";
import { useDispatch, useSelector } from "react-redux";
import { deleteTransaction } from "../components/ReduxTooklit";
import { useNavigate } from "react-router-dom";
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
    <div className="min-h-screen bg-gray-100 flex flex-col">
      <Header onAddTransaction={() => {
        setEditing(false);
        setEditItem(null);
        setShowForm(true);
      }} />

      <div className="p-4 md:p-6 lg:p-8 space-y-6 flex-1">
        {/* Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white p-5 rounded-xl shadow-xs border border-gray-200">
            <p className="text-sm font-medium text-gray-500">Total Balance</p>
            <h2 className={`text-2xl font-bold mt-1 ${getBalance() >= 0 ? "text-blue-600" : "text-red-600"}`}>
              Rs {getBalance()}
            </h2>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-xs border border-gray-200">
            <p className="text-sm font-medium text-gray-500">Income</p>
            <h2 className="text-2xl font-bold mt-1 text-green-600">
              Rs {getTotalIncome()}
            </h2>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-xs border border-gray-200">
            <p className="text-sm font-medium text-gray-500">Expenses</p>
            <h2 className="text-2xl font-bold mt-1 text-red-600">
              Rs {getTotalExpense()}
            </h2>
          </div>
        </div>

        {/* Transaction Section */}
        <div className="bg-white p-4 md:p-6 rounded-xl border border-gray-200 shadow-xs">
          <h2 className="text-xl font-bold mb-4 text-gray-800">
            Transactions
          </h2>
          
          {/* Filters Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
            <input
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full border border-gray-300 px-4 py-2 outline-none rounded-lg focus:ring-2 focus:ring-blue-400 text-sm"
              placeholder="Search transactions..."
            />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full border border-gray-300 px-4 py-2 rounded-lg outline-none focus:ring-2 focus:ring-blue-400 text-sm"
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
              className="w-full border border-gray-300 px-4 py-2 rounded-lg outline-none focus:ring-2 focus:ring-blue-400 text-sm"
            >
              <option value="All">All Types</option>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full border border-gray-300 px-4 py-2 rounded-lg outline-none focus:ring-2 focus:ring-blue-400 text-sm"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="high">Amount High → Low</option>
              <option value="low">Amount Low → High</option>
            </select>
          </div>

          {/* Desktop Table View */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-gray-200 text-gray-500 text-xs font-semibold uppercase tracking-wider">
                  <th className="pb-3 px-4">Title</th>
                  <th className="pb-3 px-4">Amount</th>
                  <th className="pb-3 px-4">Category</th>
                  <th className="pb-3 px-4">Date</th>
                  <th className="pb-3 px-4">Type</th>
                  <th className="pb-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                {sortedTransactions.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="py-6 text-center text-gray-400">
                      No transactions found.
                    </td>
                  </tr>
                ) : (
                  sortedTransactions.map((item) => (
                    <tr key={item.id} className="hover:bg-gray-50/70 transition-colors">
                      <td className="py-3.5 px-4 font-medium text-gray-900">{item.title}</td>
                      <td className={`py-3.5 px-4 font-semibold ${item.type === "income" ? "text-green-600" : "text-red-600"}`}>
                        {item.type === "income" ? "+" : "-"}Rs {item.amount}
                      </td>
                      <td className="py-3.5 px-4 text-gray-500">{item.category}</td>
                      <td className="py-3.5 px-4 text-gray-500">{item.date}</td>
                      <td className="py-3.5 px-4">
                        <span className={`px-2.5 py-0.5 text-xs font-semibold rounded-full ${
                          item.type === "income" ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"
                        }`}>
                          {item.type}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <div className="flex justify-end gap-1.5 text-xl text-gray-400">
                          <button
                            onClick={() => {
                              setEditItem(item);
                              setEditing(true);
                              setShowForm(true);
                            }}
                            className="hover:text-blue-600 transition-colors cursor-pointer p-1 rounded hover:bg-gray-150"
                            title="Edit"
                          >
                            <LiaEdit />
                          </button>
                          <button
                            onClick={() => {
                              if (window.confirm("Are you sure you want to delete this transaction?")) {
                                dispatch(deleteTransaction(item.id));
                              }
                            }}
                            className="hover:text-red-600 transition-colors cursor-pointer p-1 rounded hover:bg-gray-150"
                            title="Delete"
                          >
                            <AiTwotoneDelete />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Mobile Card List View */}
          <div className="md:hidden space-y-3">
            {sortedTransactions.length === 0 ? (
              <p className="text-center text-gray-400 py-6 text-sm">No transactions found.</p>
            ) : (
              sortedTransactions.map((item) => (
                <div
                  key={item.id}
                  className="bg-white p-4 rounded-xl border border-gray-200 shadow-2xs flex flex-col gap-3 hover:border-gray-300 transition-colors"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-semibold text-gray-800 text-sm">{item.title}</h4>
                      <p className="text-xs text-gray-400 mt-0.5">{item.date}</p>
                    </div>
                    <span className={`text-sm font-bold ${item.type === "income" ? "text-green-600" : "text-red-600"}`}>
                      {item.type === "income" ? "+" : "-"}Rs {item.amount}
                    </span>
                  </div>
                  
                  <div className="flex justify-between items-center pt-2 border-t border-gray-100">
                    <div className="flex gap-2 items-center">
                      <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-md">
                        {item.category}
                      </span>
                      <span className={`text-xs px-2 py-0.5 rounded-md font-semibold ${
                        item.type === "income" ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"
                      }`}>
                        {item.type}
                      </span>
                    </div>
                    
                    <div className="flex gap-3 text-2xl text-gray-400">
                      <button
                        onClick={() => {
                          setEditItem(item);
                          setEditing(true);
                          setShowForm(true);
                        }}
                        className="hover:text-blue-600 transition-colors cursor-pointer"
                      >
                        <LiaEdit />
                      </button>
                      <button
                        onClick={() => {
                          if (window.confirm("Are you sure you want to delete this transaction?")) {
                            dispatch(deleteTransaction(item.id));
                          }
                        }}
                        className="hover:text-red-600 transition-colors cursor-pointer"
                      >
                        <AiTwotoneDelete />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Charts Section */}
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <PieChartComponent />
            <BarchartComponent />
          </div>
          <LineChartComponent />
        </div>
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 z-50">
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
