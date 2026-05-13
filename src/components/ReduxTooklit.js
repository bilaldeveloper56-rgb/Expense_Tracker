import { createSlice } from "@reduxjs/toolkit";
import React from "react";

const redux = createSlice({
  name: "transaction",
  initialState: {
    transactions: JSON.parse(localStorage.getItem("transactionskey")) || [],
  },
  reducers: {
    addTransaction: (state, action) => {
      state.transactions.push(action.payload);
    },
    deleteTransaction: (state, action) => {
      state.transactions = state.transactions.filter(
        (transaction) => transaction.id !== action.payload,
      );
    },
    editTransaction: (state, action) => {
      const { id, updatedData } = action.payload;
      const index = state.transactions.findIndex(
        (transaction) => transaction.id === id,
      );
      if (index !== -1) {
        state.transactions[index] = {
          ...state.transactions[index],
          ...updatedData,
        };
      }
    },
    search: (state, action) => {
      const searchTerm = action.payload.toLowerCase();
      state.transactions = state.transactions.filter(
        (transaction) =>
          transaction.title.toLowerCase().includes(searchTerm) ||
          transaction.category.toLowerCase().includes(searchTerm) ||
          transaction.type.toLowerCase().includes(searchTerm),
      );
    },
  },
});
export const { addTransaction, deleteTransaction, editTransaction, search } =
  redux.actions;
export default redux.reducer;
