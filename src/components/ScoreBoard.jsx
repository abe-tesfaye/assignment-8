import '../styles/scoreboard.css';

function ScoreBoard({ wins, losses, ties }) {
  return (
    <section className="scoreboard" aria-label="Scoreboard">
      <h2 className="section-title">Score</h2>
      <div className="score-row">
        <div className="score-item">
          <span className="score-label">Wins</span>
          <span className="score-value">{wins}</span>
        </div>
        <div className="score-item">
          <span className="score-label">Losses</span>
          <span className="score-value">{losses}</span>
        </div>
        <div className="score-item">
          <span className="score-label">Ties</span>
          <span className="score-value">{ties}</span>
        </div>
      </div>
    </section>
  );
}

export default ScoreBoard;