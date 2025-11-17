Rock, Paper, Scissors React App

This project is a React single-page application built for CSC 372 Assignment 8. It is a Rock, Paper, Scissors game where the user plays against a computer that cycles through its choices before revealing the final throw.

How to Run:
1. Download or clone the repository.
2. Install the required dependencies:
npm install
3. Start the development server:
npm run dev
4. Open the local URL that Vite provides to view the app in your browser.

How the App Works:
The app is built using multiple React components. App.jsx manages all of the state for the game, including the player’s choice, the computer’s choice, the round result, the scoreboard, the animation state, and the round counter.

PlayerThrow.jsx lets the user pick rock, paper, or scissors. ComputerThrow.jsx handles the computer’s shuffle animation and reveals the final throw. ResultDisplay.jsx shows whether the user won, lost, or tied. ScoreBoard.jsx tracks wins, losses, and ties. ResetButton.jsx resets the entire game.

State is managed with React’s useState hook, and the computer shuffle animation is handled with useEffect and timers.

Images and Styling:
All images used in the game are stored in the public/images folder. Styling is organized into separate CSS files inside src/styles. No inline styles are used.

Demo Video:
Link to the assignment demo video:
https://www.loom.com/share/68d980f74b1c409383a0a944e8205f4f



Reflection:
This project helped me understand React state flow, component structure, and how to manage effects and animations. Building the computer shuffle sequence and syncing it with the final result made me more comfortable using useEffect and timers. Splitting the app into multiple components also made everything easier to manage and understand.