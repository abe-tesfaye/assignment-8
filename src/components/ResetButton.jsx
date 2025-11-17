import '../styles/resetbutton.css';

function ResetButton({ onReset }) {
  return (
    <div className="reset-wrapper">
      <button
        type="button"
        className="reset-button"
        onClick={onReset}
      >
        Reset Game
      </button>
    </div>
  );
}

export default ResetButton;