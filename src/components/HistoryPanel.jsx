import { useDispatch, useSelector } from "react-redux";

import { loadInteractionIntoForm } from "../features/interactions/interactionsSlice";
import { setMode } from "../features/ui/uiSlice";

export default function HistoryPanel() {
  const dispatch = useDispatch();
  const history = useSelector((state) => state.interactions.history);

  const startEdit = (interaction) => {
    dispatch(loadInteractionIntoForm(interaction));
    dispatch(setMode("form"));
  };

  return (
    <section className="panel">
      <div className="panel-heading">
        <div>
          <h2>Interaction History</h2>
          <p>Recent doctor conversations stored in PostgreSQL.</p>
        </div>
      </div>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Doctor</th>
              <th>Product</th>
              <th>Sentiment</th>
              <th>Date</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {history.length ? (
              history.map((item) => (
                <tr key={item.id}>
                  <td>{item.id}</td>
                  <td>{item.doctor_name}</td>
                  <td>{item.product}</td>
                  <td>
                    <span className={`sentiment-pill ${item.sentiment}`}>{item.sentiment}</span>
                  </td>
                  <td>{item.date}</td>
                  <td>
                    <button className="ghost-button" onClick={() => startEdit(item)} type="button">
                      Load into Form
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6">No interactions logged yet.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
