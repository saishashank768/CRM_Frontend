import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

import { api } from "../../api/client";

const today = new Date().toISOString().split("T")[0];

const initialForm = {
  id: null,
  doctor_name: "",
  product: "",
  notes: "",
  sentiment: "neutral",
  date: today
};

export const fetchHistory = createAsyncThunk("interactions/fetchHistory", async () => {
  return api.getHistory();
});

export const fetchSummary = createAsyncThunk("interactions/fetchSummary", async () => {
  return api.getSummary();
});

export const saveInteraction = createAsyncThunk(
  "interactions/saveInteraction",
  async (formData, { dispatch }) => {
    const { id, ...payload } = formData;
    const response = id
      ? await api.updateInteraction(id, payload)
      : await api.createInteraction(payload);

    await Promise.all([dispatch(fetchHistory()), dispatch(fetchSummary())]);
    return response;
  }
);

export const sendChatMessage = createAsyncThunk(
  "interactions/sendChatMessage",
  async (message, { dispatch }) => {
    const response = await api.sendChat(message);

    if (response.intent === "log" || response.intent === "edit") {
      await Promise.all([dispatch(fetchHistory()), dispatch(fetchSummary())]);
    }

    if (response.intent === "history" && response.interactions) {
      dispatch(historyPatched(response.interactions));
    }

    if (response.intent === "summary" && response.summary) {
      dispatch(summaryPatched(response.summary));
    }

    return {
      role: "assistant",
      message,
      payload: response
    };
  }
);

const interactionsSlice = createSlice({
  name: "interactions",
  initialState: {
    form: initialForm,
    history: [],
    summary: null,
    chatInput: "",
    chatMessages: [
      {
        role: "assistant",
        payload: {
          response:
            "Use chat to log a doctor interaction, ask for history, request a summary, or ask for the next best action."
        }
      }
    ],
    status: "idle",
    error: null
  },
  reducers: {
    updateFormField(state, action) {
      const { field, value } = action.payload;
      state.form[field] = value;
    },
    resetForm(state) {
      state.form = initialForm;
    },
    loadInteractionIntoForm(state, action) {
      state.form = {
        id: action.payload.id,
        doctor_name: action.payload.doctor_name,
        product: action.payload.product,
        notes: action.payload.notes,
        sentiment: action.payload.sentiment,
        date: action.payload.date
      };
    },
    pushUserMessage(state, action) {
      state.chatMessages.push({
        role: "user",
        payload: {
          response: action.payload
        }
      });
    },
    historyPatched(state, action) {
      state.history = action.payload;
    },
    summaryPatched(state, action) {
      state.summary = action.payload;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchHistory.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchHistory.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.history = action.payload;
      })
      .addCase(fetchHistory.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      })
      .addCase(fetchSummary.fulfilled, (state, action) => {
        state.summary = action.payload;
      })
      .addCase(saveInteraction.fulfilled, (state) => {
        state.form = initialForm;
      })
      .addCase(saveInteraction.rejected, (state, action) => {
        state.error = action.error.message;
      })
      .addCase(sendChatMessage.fulfilled, (state, action) => {
        state.chatMessages.push({
          role: "assistant",
          payload: action.payload.payload
        });
      })
      .addCase(sendChatMessage.rejected, (state, action) => {
        state.error = action.error.message;
      });
  }
});

export const {
  updateFormField,
  resetForm,
  loadInteractionIntoForm,
  pushUserMessage,
  historyPatched,
  summaryPatched
} = interactionsSlice.actions;

export default interactionsSlice.reducer;
