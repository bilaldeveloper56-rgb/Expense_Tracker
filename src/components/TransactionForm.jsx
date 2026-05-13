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

  // 🟡 Handle change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };
  // 🔴 Validation
  // const validate = () => {
  //   let newErrors = {};

  //   if (!formData.title) {
  //     newErrors.title = "Title is required";
  //   } else if (formData.title.length > 30) {
  //     newErrors.title = "Max 30 characters allowed";
  //   }

  //   if (!formData.amount || formData.amount <= 0) {
  //     newErrors.amount = "Enter valid amount";
  //   }

  //   if (!formData.category) {
  //     newErrors.category = "Select category";
  //   }

  //   return newErrors;
  // };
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
  // 🔵 Submit
  const handleSubmit = (e) => {
    e.preventDefault();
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
  };

  return (
    <div className="bg-white p-5 rounded-2xl shadow border w-full max-w-lg relative">
      <h2 className="text-2xl text-gray-800 text-center font-bold mb-4">Transaction Form</h2>

        <button type="button" onClick={formhide} className="absolute top-5 cursor-pointer right-2 text-gray-500 hover:text-gray-700">
          ❌
        </button>
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Title */}
        <div>
          <input
            type="text"
            name="title"
            placeholder="Title (max 30 chars)"
            value={formData.title}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-500"
          />
          {errors.title && (
            <p className="text-red-500 text-xs mt-1">{errors.title}</p>
          )}
        </div>
        <div>
          <input
            type="number"
            name="amount"
            placeholder="Amount"
            value={formData.amount}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-500"
          />
          {errors.amount && (
            <p className="text-red-500 text-xs mt-1">{errors.amount}</p>
          )}
        </div>

        <div>
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded-lg"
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

        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          className="w-full border px-3 py-2 rounded-lg"
        />

        <div className="flex gap-4 text-sm">
          <label className="flex items-center gap-2">
            <input
              type="radio"
              name="type"
              value="income"
              checked={formData.type === "income"}
              onChange={handleChange}
            />
            <span className="text-green-600">Income</span>
          </label>

          <label className="flex items-center gap-2">
            <input
              type="radio"
              name="type"
              value="expense"
              checked={formData.type === "expense"}
              onChange={handleChange}
            />
            <span className="text-red-600">Expense</span>
          </label>
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
        >
          {editing ? "Update" : "Add Transaction"}
        </button>
      </form>
    </div>
  );
}
