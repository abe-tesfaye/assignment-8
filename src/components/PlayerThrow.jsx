import '../styles/playerthrow.css';

const CHOICES = [
  { id: 'rock', label: 'Rock', imagePath: '/images/rock.PNG' },
  { id: 'paper', label: 'Paper', imagePath: '/images/paper.PNG' },
  { id: 'scissors', label: 'Scissors', imagePath: '/images/scissors.PNG' }
];

function PlayerThrow({ selectedChoice, onSelect, disabled }) {
  return (
    <section className="player-throw" aria-label="Player throw selection">
      <h2 className="section-title">Your Throw</h2>
      <div className="throws-grid">
        {CHOICES.map((choice) => {
          const isSelected = selectedChoice === choice.id;
          const buttonClass = isSelected ? 'throw-button selected' : 'throw-button';

          return (
            <button
              key={choice.id}
              type="button"
              className={buttonClass}
              onClick={() => onSelect(choice.id)}
              disabled={disabled}
              aria-pressed={isSelected}
            >
              <img
                src={choice.imagePath}
                alt={choice.label}
                className="throw-image"
              />
              <span className="throw-label">{choice.label}</span>
            </button>
          );
        })}
      </div>
      {disabled && (
        <p className="hint-text">Please wait while the computer chooses…</p>
      )}
    </section>
  );
}

export default PlayerThrow;