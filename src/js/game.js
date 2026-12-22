export const game = {
    playerStarts: Math.random() < 0.5,
    get playerSign() {
        return this.playerStarts ? 'x' : 'o';
    },
    get computerSign() {
        return this.playerStarts ? 'o' : 'x';
    },
    getPlayerClassName: function () {
        return this.playerStarts ? 'cross' : 'nought';
    },
    getComputerClassName: function () {
        return this.playerStarts ? 'nought' : 'cross';
    },
    switchStarter: function () {
        this.playerStarts = !this.playerStarts;
    },
    playerScores: 0,
    computerScores: 0,
    resetScores: function () {
        this.playerScores = 0;
        this.computerScores = 0;
    },
    board: [],
    resetBoard: function () {
        this.board = Array(9).fill(null);
    }
};

export const winningSequences = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];
