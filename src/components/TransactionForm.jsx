import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addTransaction, editTransaction } from "./ReduxTooklit";

export default function TransactionForm({
  editItem,
  editing,
  setEditItem,
  setEditing,
  formhide,
}) {
  const [formData, setFormData] = useState({
    id: Date.now(),
    title: "",
    amount: "",
    category: "",
    date: new Date().toISOString().split("T")[0],
    type: "expense",
  });
  
  const [errors, setErrors] = useState({});
  const objoftransaction = useSelector(
    (state) => state.transictionlist.transactions,
  );
  const dispatch = useDispatch();

  const categories = [
    "Food & Dining",
    "Transportation",
    "Shopping",
    "Entertainment",
    "Bills & Utilities",
    "Healthcare",
    "Education",
    "Income",
  ];

  // Handle change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  useEffect(() => {
    localStorage.setItem("transactionskey", JSON.stringify(objoftransaction));
  }, [objoftransaction]);

  useEffect(() => {
    if (editing && editItem) {
      setFormData({
        id: editItem.id,
        title: editItem.title,
        amount: editItem.amount,
        category: editItem.category,
        date: editItem.date,
        type: editItem.type,
      });
    }
  }, [editing, editItem]);

  // Submit
  const handleSubmit = (e) => {
    e.preventDefault();

    // Simple inline validation
    let validationErrors = {};
    if (!formData.title.trim()) {
      validationErrors.title = "Title is required";
    }
    if (!formData.amount || Number(formData.amount) <= 0) {
      validationErrors.amount = "Enter a valid amount (> 0)";
    }
    if (!formData.category) {
      validationErrors.category = "Please select a category";
    }

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});

    if (editing) {
      dispatch(
        editTransaction({
          id: formData.id,
          updatedData: formData,
        }),
      );
      setEditing(false);
      setEditItem(null);
    } else {
      dispatch(addTransaction(formData));
    }

    setFormData({
      id: Date.now(),
      title: "",
      amount: "",
      category: "",
      date: new Date().toISOString().split("T")[0],
      type: "expense",
    });

    if (formhide) {
      formhide();
    }
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-xl border border-gray-100 w-full max-w-md relative animate-in fade-in zoom-in-95 duration-200">
      <button
        type="button"
        onClick={formhide}
        className="absolute top-5 right-5 text-gray-400 hover:text-gray-600 transition-colors cursor-pointer text-lg p-1 rounded-full hover:bg-gray-100"
        aria-label="Close form"
      >
        ✕
      </button>

      <h2 className="text-xl text-gray-800 font-bold mb-5">
        {editing ? "Edit Transaction" : "Add Transaction"}
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Title */}
        <div>
          <label className="block text-xs font-medium text-gray-500 mb-1">Title</label>
          <input
            type="text"
            name="title"
            placeholder="e.g. Weekly Groceries"
            value={formData.title}
            onChange={handleChange}
            maxLength={30}
            className="w-full border border-gray-300 px-3 py-2 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 text-sm"
          />
          {errors.title && (
            <p className="text-red-500 text-xs mt-1">{errors.title}</p>
          )}
        </div>

        {/* Amount */}
        <div>
          <label className="block text-xs font-medium text-gray-500 mb-1">Amount (Rs)</label>
          <input
            type="number"
            name="amount"
            placeholder="0.00"
            value={formData.amount}
            onChange={handleChange}
            className="w-full border border-gray-300 px-3 py-2 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 text-sm"
          />
          {errors.amount && (
            <p className="text-red-500 text-xs mt-1">{errors.amount}</p>
          )}
        </div>

        {/* Category */}
        <div>
          <label className="block text-xs font-medium text-gray-500 mb-1">Category</label>
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            className="w-full border border-gray-300 px-3 py-2 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 text-sm"
          >
            <option value="">Select Category</option>
            {categories.map((cat, i) => (
              <option key={i} value={cat}>
                {cat}
              </option>
            ))}
          </select>
          {errors.category && (
            <p className="text-red-500 text-xs mt-1">{errors.category}</p>
          )}
        </div>

        {/* Date */}
        <div>
          <label className="block text-xs font-medium text-gray-500 mb-1">Date</label>
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            className="w-full border border-gray-300 px-3 py-2 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 text-sm"
          />
        </div>

        {/* Type (Radio) */}
        <div>
          <label className="block text-xs font-medium text-gray-500 mb-1">Transaction Type</label>
          <div className="flex gap-4 mt-2">
            <label className="flex items-center gap-2 cursor-pointer text-sm font-medium">
              <input
                type="radio"
                name="type"
                value="income"
                checked={formData.type === "income"}
                onChange={handleChange}
                className="w-4 h-4 text-blue-600 focus:ring-blue-500 border-gray-300"
              />
              <span className="text-green-600">Income</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer text-sm font-medium">
              <input
                type="radio"
                name="type"
                value="expense"
                checked={formData.type === "expense"}
                onChange={handleChange}
                className="w-4 h-4 text-blue-600 focus:ring-blue-500 border-gray-300"
              />
              <span className="text-red-600">Expense</span>
            </label>
          </div>
        </div>

        {/* Submit button */}
        <button
          type="submit"
          className="w-full mt-2 bg-blue-600 text-white py-2.5 rounded-lg hover:bg-blue-700 transition-colors font-semibold text-sm cursor-pointer shadow-sm"
        >
          {editing ? "Update Transaction" : "Add Transaction"}
        </button>
      </form>
    </div>
  );
}
