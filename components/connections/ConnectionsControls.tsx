import { MAX_MISTAKES } from "@/data/connections";

interface ConnectionsControlsProps {
  selectedCount: number;
  mistakes: number;
  onShuffle: () => void;
  onDeselect: () => void;
  onSubmit: () => void;
  disabled: boolean;
}

export function ConnectionsControls({
  selectedCount,
  mistakes,
  onShuffle,
  onDeselect,
  onSubmit,
  disabled,
}: ConnectionsControlsProps) {
  return (
    <div className="connections-controls">
      {/* Mistakes display */}
      <div className="mistakes-tracker">
        <p className="mistakes-label">Mistakes remaining:</p>
        <div className="mistakes-dots">
          {Array.from({ length: MAX_MISTAKES }).map((_, index) => (
            <div
              key={index}
              className={`mistake-dot${
                index < MAX_MISTAKES - mistakes ? " mistake-dot--filled" : ""
              }`}
            />
          ))}
        </div>
      </div>

      {/* Action buttons */}
      <div className="action-buttons">
        <button
          className="control-button control-button--secondary"
          onClick={onShuffle}
          disabled={disabled}
        >
          Shuffle
        </button>
        <button
          className="control-button control-button--secondary"
          onClick={onDeselect}
          disabled={disabled || selectedCount === 0}
        >
          Deselect All
        </button>
        <button
          className="control-button control-button--primary"
          onClick={onSubmit}
          disabled={disabled || selectedCount !== 4}
        >
          Submit
        </button>
      </div>
    </div>
  );
}
