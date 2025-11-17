import '../styles/resultdisplay.css';

function formatChoice(choice) {
  if (!choice) return '—';
  return choice.charAt(0).toUpperCase() + choice.slice(1);
}

function getResultMessage(result) {
  if (result === 'win') return 'You win this round!';
  if (result === 'lose') return 'You lose this round.';
  if (result === 'tie') return 'It’s a tie.';
  return 'Pick a throw to start the game.';
}

function ResultDisplay({ playerChoice, computerChoice, result }) {
  const message = getResultMessage(result);

  return (
    <section className="result-display" aria-label="Round result">
      <h2 className="section-title">Result</h2>
      <div className="choices-summary">
        <p>
          <strong>Your throw:</strong> {formatChoice(playerChoice)}
        </p>
        <p>
          <strong>Computer&apos;s throw:</strong> {formatChoice(computerChoice)}
        </p>
      </div>
      <p className="result-message">{message}</p>
    </section>
  );
}

export default ResultDisplay;