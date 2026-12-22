import {
    appendSign, highlightUsername, showMessageBox, hideMessageBox,
    showWinLine, hideWinLine, setPreview, setScore
} from './ui';
import {game} from './game';
import {PLAYER, COMPUTER, findWinningSequence, getFreePositions, getComputerMove} from './ai';
import '../scss/style.scss';

const COMPUTER_DELAY = 600;
const MESSAGE_DELAY = 1800;
const DIFFICULTY_KEY = 'tic-tac-toe-difficulty';

const username = (prompt('Enter your name:') || '').trim() || 'You';
const boardSquares = document.querySelectorAll('.square');
const difficultySelect = document.getElementById('difficulty');

let playerTurnNow = false;
let timer;

const labelSquare = (position, content) => {
    boardSquares[position].setAttribute('aria-label', `Square ${position + 1}, ${content}`);
};

const startNewRound = () => {
    clearTimeout(timer);
    hideMessageBox();
    hideWinLine();
    game.resetBoard();
    boardSquares.forEach((square, i) => {
        square.innerHTML = '';
        labelSquare(i, 'empty');
    });
    document.getElementById('player-username').innerText = `${username} (${game.playerSign})`;
    document.getElementById('computer-username').innerText = `Computer (${game.computerSign})`;
    passTurn(game.playerStarts);
};

const passTurn = (toPlayer) => {
    playerTurnNow = toPlayer;
    setPreview(toPlayer ? game.getPlayerClassName() : null);
    if (toPlayer) {
        highlightUsername('player-username', 'computer-username');
    } else {
        highlightUsername('computer-username', 'player-username');
        timer = setTimeout(computerTurn, COMPUTER_DELAY);
    }
};

const computerTurn = () => {
    makeTurn(getComputerMove(game.board, difficultySelect.value), COMPUTER);
};

const makeTurn = (position, role) => {
    const isPlayer = role === PLAYER;
    game.board[position] = role;
    appendSign(boardSquares[position], isPlayer ? game.getPlayerClassName() : game.getComputerClassName());
    labelSquare(position, isPlayer ? game.playerSign : game.computerSign);

    const winningSequence = findWinningSequence(game.board, role);
    if (winningSequence) {
        zoomWinningSequence(winningSequence);
        game[isPlayer ? 'playerScores' : 'computerScores']++;
        finishRound(isPlayer ? `${username} won!` : 'Computer won!');
    } else if (getFreePositions(game.board).length === 0) {
        game.playerScores++;
        game.computerScores++;
        finishRound('Draw!');
    } else {
        passTurn(!isPlayer);
    }
};

const finishRound = (message) => {
    playerTurnNow = false;
    setPreview(null);
    game.switchStarter();
    updateScores();
    timer = setTimeout(() => showMessageBox(message), MESSAGE_DELAY);
};

const updateScores = () => {
    setScore('player-score', game.playerScores);
    setScore('computer-score', game.computerScores);
};

const zoomWinningSequence = (sequence) => {
    sequence.forEach((i) => {
        boardSquares[i].firstElementChild.classList.add('zoom');
    });
    showWinLine(sequence);
};

boardSquares.forEach((square, i) => {
    square.addEventListener('click', () => {
        if (playerTurnNow && !game.board[i]) {
            makeTurn(i, PLAYER);
        }
    });
});

difficultySelect.value = localStorage.getItem(DIFFICULTY_KEY) || difficultySelect.value;

difficultySelect.addEventListener('change', () => {
    localStorage.setItem(DIFFICULTY_KEY, difficultySelect.value);
    startNewRound();
});

document.getElementById('continue-btn').addEventListener('click', startNewRound);

document.getElementById('new-game-btn').addEventListener('click', startNewRound);

document.getElementById('reset-btn').addEventListener('click', () => {
    game.resetScores();
    updateScores();
    startNewRound();
});

startNewRound();
