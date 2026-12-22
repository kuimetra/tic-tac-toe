import {winningSequences} from './game';

export const PLAYER = 'player';
export const COMPUTER = 'computer';

const opponentOf = (role) => role === COMPUTER ? PLAYER : COMPUTER;

export const findWinningSequence = (board, role) =>
    winningSequences.find((sequence) => sequence.every((pos) => board[pos] === role));

export const getFreePositions = (board) =>
    [...Array(9).keys()].filter((pos) => board[pos] === null);

const pickRandom = (items) => items[Math.floor(Math.random() * items.length)];

const getRandomPosition = (board) => pickRandom(getFreePositions(board));

const makeMove = (board, position, role) => {
    const nextBoard = board.slice();
    nextBoard[position] = role;
    return nextBoard;
};

const findWinningMove = (board, role) =>
    getFreePositions(board).find((pos) => findWinningSequence(makeMove(board, pos, role), role));

const cache = new Map();

const evaluate = (board, role) => {
    const key = board.map((cell) => cell || '-').join() + role;
    if (!cache.has(key)) {
        const free = getFreePositions(board);
        let score;
        if (findWinningSequence(board, opponentOf(role))) {
            score = -(free.length + 1);
        } else if (free.length === 0) {
            score = 0;
        } else {
            score = Math.max(...free.map((pos) => scoreMove(board, pos, role)));
        }
        cache.set(key, score);
    }
    return cache.get(key);
};

const scoreMove = (board, position, role) => -evaluate(makeMove(board, position, role), opponentOf(role));

const trapChance = (board, position, role) => {
    const nextBoard = makeMove(board, position, role);
    const opponent = opponentOf(role);
    const replies = getFreePositions(nextBoard);
    if (findWinningSequence(nextBoard, role) || replies.length === 0) {
        return 0;
    }
    const mistakes = replies.filter((reply) => scoreMove(nextBoard, reply, opponent) < 0);
    return mistakes.length / replies.length;
};

const keepBest = (moves, key) => {
    const best = Math.max(...moves.map((move) => move[key]));
    return moves.filter((move) => move[key] === best);
};

const getBestMove = (board) => {
    const moves = getFreePositions(board).map((position) => ({
        position,
        score: scoreMove(board, position, COMPUTER),
        trap: trapChance(board, position, COMPUTER)
    }));
    return pickRandom(keepBest(keepBest(moves, 'score'), 'trap')).position;
};

const getSimpleMove = (board) => {
    const urgentMoves = [findWinningMove(board, COMPUTER), findWinningMove(board, PLAYER)];
    const urgentMove = urgentMoves.find((pos) => pos !== undefined);
    return urgentMove === undefined ? getRandomPosition(board) : urgentMove;
};

const strategies = {
    easy: getRandomPosition,
    medium: getSimpleMove,
    hard: getBestMove
};

export const getComputerMove = (board, difficulty) => strategies[difficulty](board);
