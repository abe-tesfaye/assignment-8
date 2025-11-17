import { useEffect, useState } from 'react';
import '../styles/computerthrow.css';

const CHOICES = ['rock', 'paper', 'scissors'];

const IMAGE_MAP = {
  rock: '/images/rock.PNG',
  paper: '/images/paper.PNG',
  scissors: '/images/scissors.PNG',
  question: '/images/question-mark.PNG'
};

function getAltText(choice) {
  if (choice === 'rock') return 'Computer chose rock';
  if (choice === 'paper') return 'Computer chose paper';
  if (choice === 'scissors') return 'Computer chose scissors';
  return 'Computer throw is hidden';
}

function ComputerThrow({ round, onReveal }) {
  const [displayedChoice, setDisplayedChoice] = useState('question');

  useEffect(() => {
    if (round === 0) {
      setDisplayedChoice('question');
      return;
    }

    let index = 0;

    const intervalId = setInterval(() => {
      setDisplayedChoice(CHOICES[index]);
      index = (index + 1) % CHOICES.length;
    }, 500);

    const timeoutId = setTimeout(() => {
      clearInterval(intervalId);
      const finalChoice =
        CHOICES[Math.floor(Math.random() * CHOICES.length)];
      setDisplayedChoice(finalChoice);
      if (onReveal) {
        onReveal(finalChoice);
      }
    }, 3000);

    return () => {
      clearInterval(intervalId);
      clearTimeout(timeoutId);
    };
  }, [round, onReveal]);

  const imageSrc = IMAGE_MAP[displayedChoice] || IMAGE_MAP.question;

  return (
    <section className="computer-throw" aria-label="Computer throw">
      <h2 className="section-title">Computer&apos;s Throw</h2>
      <div className="computer-image-wrapper">
        <img
          src={imageSrc}
          alt={getAltText(displayedChoice)}
          className="computer-image"
        />
      </div>
      <p className="computer-status">
        {round === 0
          ? 'Waiting for you to choose…'
          : displayedChoice === 'question'
          ? 'Shuffling choices…'
          : 'Computer has chosen.'}
      </p>
    </section>
  );
}

export default ComputerThrow;