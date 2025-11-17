import { useState } from 'react';
import PlayerThrow from './components/PlayerThrow.jsx';
import ComputerThrow from './components/ComputerThrow.jsx';
import ResultDisplay from './components/ResultDisplay.jsx';
import ScoreBoard from './components/ScoreBoard.jsx';
import ResetButton from './components/ResetButton.jsx';
import './styles/app.css';

const CHOICES = ['rock', 'paper', 'scissors'];

function determineResult(player, computer) {
  if (!player || !computer) {
    return '';
  }

  if (player === computer) {
    return 'tie';
  }

  if (
    (player === 'rock' && computer === 'scissors') ||
    (player === 'paper' && computer === 'rock') ||
    (player === 'scissors' && computer === 'paper')
  ) {
    return 'win';
  }

  return 'lose';
}

function App() {
  const [playerChoice, setPlayerChoice] = useState(null);
  const [computerChoice, setComputerChoice] = useState(null);
  const [result, setResult] = useState('');
  const [round, setRound] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const [wins, setWins] = useState(0);
  const [losses, setLosses] = useState(0);
  const [ties, setTies] = useState(0);

  function handlePlayerSelect(choice) {
    if (isAnimating) return;

    if (!CHOICES.includes(choice)) return;

    setPlayerChoice(choice);
    setComputerChoice(null);
    setResult('');
    setIsAnimating(true);
    setRound((prevRound) => prevRound + 1);
  }

  function handleComputerReveal(finalChoice) {
    setComputerChoice(finalChoice);
    const outcome = determineResult(playerChoice, finalChoice);
    setResult(outcome);

    if (outcome === 'win') setWins((prev) => prev + 1);
    else if (outcome === 'lose') setLosses((prev) => prev + 1);
    else if (outcome === 'tie') setTies((prev) => prev + 1);

    setIsAnimating(false);
  }

  function handleReset() {
    setPlayerChoice(null);
    setComputerChoice(null);
    setResult('');
    setRound(0);
    setIsAnimating(false);
    setWins(0);
    setLosses(0);
    setTies(0);
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Rock, Paper, Scissors X React</h1>
        <p className="app-subtitle">
          Choose your throw and watch the computer shuffle before it decides.
        </p>
      </header>

      <main className="app-main">
        <section className="throws-section" aria-label="Game throws">
          <PlayerThrow
            selectedChoice={playerChoice}
            onSelect={handlePlayerSelect}
            disabled={isAnimating}
          />

          <ComputerThrow round={round} onReveal={handleComputerReveal} />
        </section>

        <section className="result-and-controls" aria-label="Game result and controls">
          <ResultDisplay
            playerChoice={playerChoice}
            computerChoice={computerChoice}
            result={result}
          />

          <div className="controls-row">
            <ScoreBoard wins={wins} losses={losses} ties={ties} />
            <ResetButton onReset={handleReset} />
          </div>
        </section>
      </main>

      <footer className="app-footer">
        <p>Use keyboard Tab and Enter/Space to play if you prefer not to use a mouse.</p>
      </footer>
    </div>
  );
}

export default App;