import { useDispatch, useSelector } from "react-redux";

import { setMode } from "../features/ui/uiSlice";

const modes = [
  { label: "Form Mode", value: "form" },
  { label: "Chat Mode", value: "chat" }
];

export default function ModeToggle() {
  const dispatch = useDispatch();
  const mode = useSelector((state) => state.ui.mode);

  return (
    <div className="mode-toggle">
      {modes.map((item) => (
        <button
          key={item.value}
          className={mode === item.value ? "mode-button active" : "mode-button"}
          onClick={() => dispatch(setMode(item.value))}
          type="button"
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}
