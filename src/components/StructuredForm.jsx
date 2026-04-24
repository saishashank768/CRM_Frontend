import { useDispatch, useSelector } from "react-redux";

import {
  resetForm,
  saveInteraction,
  updateFormField
} from "../features/interactions/interactionsSlice";

const sentiments = ["positive", "neutral", "negative"];

export default function StructuredForm() {
  const dispatch = useDispatch();
  const form = useSelector((state) => state.interactions.form);

  const onChange = (event) => {
    dispatch(
      updateFormField({
        field: event.target.name,
        value: event.target.value
      })
    );
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    await dispatch(saveInteraction(form));
  };

  return (
    <section className="panel">
      <div className="panel-heading">
        <div>
          <h2>Structured Form</h2>
          <p>Capture doctor meetings with clean CRM fields.</p>
        </div>
        {form.id ? (
          <button className="ghost-button" onClick={() => dispatch(resetForm())} type="button">
            Cancel Edit
          </button>
        ) : null}
      </div>

      <form className="form-grid" onSubmit={onSubmit}>
        <label>
          Doctor Name
          <input
            name="doctor_name"
            onChange={onChange}
            placeholder="Dr. Ananya Rao"
            required
            value={form.doctor_name}
          />
        </label>

        <label>
          Product
          <input
            name="product"
            onChange={onChange}
            placeholder="CardioPlus"
            required
            value={form.product}
          />
        </label>

        <label>
          Sentiment
          <select name="sentiment" onChange={onChange} value={form.sentiment}>
            {sentiments.map((sentiment) => (
              <option key={sentiment} value={sentiment}>
                {sentiment}
              </option>
            ))}
          </select>
        </label>

        <label>
          Date
          <input name="date" onChange={onChange} required type="date" value={form.date} />
        </label>

        <label className="full-span">
          Notes
          <textarea
            name="notes"
            onChange={onChange}
            placeholder="Shared efficacy data, doctor asked for safety comparison and sample packs."
            required
            rows="6"
            value={form.notes}
          />
        </label>

        <button className="primary-button full-span" type="submit">
          {form.id ? "Update Interaction" : "Save Interaction"}
        </button>
      </form>
    </section>
  );
}
