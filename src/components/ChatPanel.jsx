import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  pushUserMessage,
  sendChatMessage
} from "../features/interactions/interactionsSlice";

function AssistantPayload({ payload }) {
  return (
    <div className="assistant-payload">
      <p>{payload.response}</p>

      {payload.extracted_data ? (
        <pre>{JSON.stringify(payload.extracted_data, null, 2)}</pre>
      ) : null}

      {payload.suggestion ? <p className="suggestion">{payload.suggestion}</p> : null}
      {payload.suggestion ? <div className="suggestion-label">Suggested Next Action</div> : null}

      {payload.summary ? (
        <div className="inline-summary">
          <strong>Total meetings:</strong> {payload.summary.total_meetings}
        </div>
      ) : null}

      {payload.interaction ? (
        <div className="inline-summary">
          <strong>Saved record:</strong> #{payload.interaction.id} for {payload.interaction.doctor_name}
        </div>
      ) : null}
    </div>
  );
}

export default function ChatPanel() {
  const dispatch = useDispatch();
  const messages = useSelector((state) => state.interactions.chatMessages);
  const [message, setMessage] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    const trimmed = message.trim();
    if (!trimmed) {
      return;
    }

    dispatch(pushUserMessage(trimmed));
    setMessage("");
    await dispatch(sendChatMessage(trimmed));
  };

  return (
    <section className="panel">
      <div className="panel-heading">
        <div>
          <h2>Conversational Chat</h2>
          <p>Ask the AI to log, edit, summarize, or suggest follow-ups.</p>
        </div>
      </div>

      <div className="chat-shell">
        <div className="chat-messages">
          {messages.map((item, index) => (
            <div
              key={`${item.role}-${index}`}
              className={item.role === "user" ? "chat-bubble user" : "chat-bubble assistant"}
            >
              {item.role === "user" ? (
                <p>{item.payload.response}</p>
              ) : (
                <AssistantPayload payload={item.payload} />
              )}
            </div>
          ))}
        </div>

        <form className="chat-form" onSubmit={onSubmit}>
          <input
            onChange={(event) => setMessage(event.target.value)}
            placeholder="Example: Met Dr. Mehta about Neurofen, she was positive and asked for a follow-up next week."
            value={message}
          />
          <button className="primary-button" type="submit">
            Send
          </button>
        </form>
      </div>
    </section>
  );
}
