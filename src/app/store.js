import { configureStore } from "@reduxjs/toolkit";

import interactionsReducer from "../features/interactions/interactionsSlice";
import uiReducer from "../features/ui/uiSlice";

export const store = configureStore({
  reducer: {
    interactions: interactionsReducer,
    ui: uiReducer
  }
});
