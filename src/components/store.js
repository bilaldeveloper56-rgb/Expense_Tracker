import { configureStore } from "@reduxjs/toolkit";
import transactionreducer from "./ReduxTooklit.js"

const store = configureStore({
    reducer:{
        transictionlist: transactionreducer
    }
})
export default store;