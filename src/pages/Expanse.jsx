import React, { useState } from "react";
import { LiaEdit } from "react-icons/lia";
import { AiTwotoneDelete } from "react-icons/ai";
import { useDispatch, useSelector } from "react-redux";
import { deleteTransaction } from "../components/ReduxTooklit";
import TransactionForm from "../components/TransactionForm";

const Expanse = ({ editItem, setEditItem, editing, setEditing }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState("newest");
  
  const expansedata = useSelector(
    (state) => state.transictionlist.transactions,
  );
  const dispatch = useDispatch();

  const filteredTransactions = expansedata.filter((transaction) => {
    const matchsearch =
      transaction.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      transaction.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      transaction.type.toLowerCase().includes(searchTerm.toLowerCase());

    const isExpense = transaction.type.toLowerCase() === "expense";
    const matchCategory =
      selectedCategory === "All" || transaction.category === selectedCategory;

    return matchsearch && isExpense && matchCategory;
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

  return (
    <div className="p-4 md:p-6 lg:p-8 space-y-6">
      <div className="bg-white p-4 md:p-6 rounded-xl border border-gray-200 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-6">
          <h2 className="text-xl font-bold text-gray-800">
            Expense Transactions
          </h2>
          <span className="text-xs bg-red-50 text-red-700 px-3 py-1 rounded-full font-semibold self-start sm:self-auto">
            Total Expense: Rs {expansedata.filter(t => t.type === "expense").reduce((sum, t) => sum + Number(t.amount), 0)}
          </span>
        </div>

        {/* Filter controls */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
          <input
            type="search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full border border-gray-300 px-4 py-2 outline-none rounded-lg focus:ring-2 focus:ring-blue-400 text-sm"
            placeholder="Search expenses..."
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
                    No expense transactions found.
                  </td>
                </tr>
              ) : (
                sortedTransactions.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-55 transition-colors">
                    <td className="py-3.5 px-4 font-medium text-gray-900">{item.title}</td>
                    <td className="py-3.5 px-4 font-semibold text-red-600">
                      -Rs {item.amount}
                    </td>
                    <td className="py-3.5 px-4 text-gray-500">{item.category}</td>
                    <td className="py-3.5 px-4 text-gray-500">{item.date}</td>
                    <td className="py-3.5 px-4">
                      <span className="px-2.5 py-0.5 text-xs font-semibold rounded-full bg-red-50 text-red-700">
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
                          className="hover:text-blue-600 transition-colors cursor-pointer p-1 rounded hover:bg-gray-100"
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
                          className="hover:text-red-600 transition-colors cursor-pointer p-1 rounded hover:bg-gray-100"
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
            <p className="text-center text-gray-400 py-6 text-sm">No expense transactions found.</p>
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
                  <span className="text-sm font-bold text-red-600">
                    -Rs {item.amount}
                  </span>
                </div>
                
                <div className="flex justify-between items-center pt-2 border-t border-gray-100">
                  <div className="flex gap-2 items-center">
                    <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-md">
                      {item.category}
                    </span>
                    <span className="text-xs px-2 py-0.5 rounded-md font-semibold bg-red-50 text-red-700">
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
};

export default Expanse;
