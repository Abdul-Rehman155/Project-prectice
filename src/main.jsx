import React from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import App from "./App";
// import store from './store.js';
import { configureStore } from "@reduxjs/toolkit";
import formReducer from "./FormSlice";

const store = configureStore({
  reducer: {
    form: formReducer,
  },
});

// export default store;
createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <App />
  </Provider>
);
