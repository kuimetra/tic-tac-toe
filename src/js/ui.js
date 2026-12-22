const signShapes = {
    cross: '<path pathLength="1" d="M22 22 L78 78"/><path pathLength="1" d="M78 22 L22 78"/>',
    nought: '<circle pathLength="1" cx="50" cy="50" r="30" transform="rotate(-90 50 50)"/>'
};

export const appendSign = (div, sign) => {
    div.insertAdjacentHTML('beforeend',
        `<div class="sign ${sign}"><svg viewBox="0 0 100 100" aria-hidden="true">${signShapes[sign]}</svg></div>`);
};

export const showWinLine = (sequence) => {
    const center = (pos) => [50 + 100 * (pos % 3), 50 + 100 * Math.floor(pos / 3)];
    const [startX, startY] = center(sequence[0]);
    const [endX, endY] = center(sequence[2]);
    const extraX = (endX - startX) * 0.15;
    const extraY = (endY - startY) * 0.15;
    const line = document.getElementById('win-line');
    line.setAttribute('x1', startX - extraX);
    line.setAttribute('y1', startY - extraY);
    line.setAttribute('x2', endX + extraX);
    line.setAttribute('y2', endY + extraY);
    line.classList.add('drawn');
};

export const hideWinLine = () => document.getElementById('win-line').classList.remove('drawn');

export const setPreview = (sign) => {
    const board = document.getElementById('board');
    board.classList.remove('preview-cross', 'preview-nought');
    if (sign) {
        board.classList.add(`preview-${sign}`);
    }
};

export const setScore = (id, score) => {
    const element = document.getElementById(id);
    if (element.innerText !== score.toString()) {
        element.innerText = score.toString();
        element.classList.remove('bump');
        void element.offsetWidth;
        element.classList.add('bump');
    }
};

export const highlightUsername = (classToAdd, classToRemove) => {
    document.getElementById(classToAdd).classList.add('highlight-player-name');
    document.getElementById(classToRemove).classList.remove('highlight-player-name');
}

export const showMessageBox = (msg) => {
    document.getElementById('winner-message').innerText = msg;
    document.getElementById('winner-message-background').classList.add('show-winner-messagebox');
}

export const hideMessageBox = () => document.getElementById('winner-message-background')
    .classList.remove('show-winner-messagebox');
