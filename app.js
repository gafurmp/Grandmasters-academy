import { Chess } from "chess.js";

const pieceNames = { k:"king", q:"queen", r:"rook", b:"bishop", n:"knight", p:"pawn" };
const pieceSvgs = {
  k: `<path class="piece-cross" d="M22.5 11.63V6M20 8.2h5"/><g class="piece-fill"><path d="M22.5 24.5c2.2-3.5 3.6-6.8 2.8-9.5-.5-1.6-1.5-2.5-2.8-2.5s-2.3.9-2.8 2.5c-.8 2.7.6 6 2.8 9.5z"/><path d="M11.5 37.5c5.5 3 16.5 3 22 0v-7.5s8-4.1 5.6-9.8c-2.6-6.1-12.5-3.6-16.6 3.5-4.1-7.1-14-9.6-16.6-3.5-2.4 5.7 5.6 9.8 5.6 9.8v7.5z"/></g><g class="piece-detail"><path d="M12.2 30.2c5.2-2.6 15.4-2.6 20.6 0M12.2 33.4c5.2-2.6 15.4-2.6 20.6 0M12.2 36.6c5.2-2.6 15.4-2.6 20.6 0"/></g>`,
  q: `<g class="piece-fill"><circle cx="6.5" cy="12" r="2.5"/><circle cx="14" cy="9" r="2.5"/><circle cx="22.5" cy="7.8" r="2.5"/><circle cx="31" cy="9" r="2.5"/><circle cx="38.5" cy="12" r="2.5"/><path d="M9.5 26.5c8.2-1.4 17.8-1.4 26 0l2.4-12.3L31 24.6l-.4-13.2-5 12.8-3.1-13.8-3.1 13.8-5-12.8L14 24.6 7.1 14.2 9.5 26.5z"/><path d="M9.5 26.5c0 2 1.4 2.2 2.2 4 .8 1.5.7 1.2.4 3.3-1.2.8-1.2 2.2-1.2 2.2-.9 1.3.4 2.2.4 2.2 6.4 1.1 16 1.1 22.4 0 0 0 1.3-.9.4-2.2 0 0 0-1.4-1.2-2.2-.3-2.1-.4-1.8.4-3.3.8-1.8 2.2-2 2.2-4-8.2-1.4-17.8-1.4-26 0z"/></g><g class="piece-detail"><path d="M12.2 29.3c5.6-1.3 15-1.3 20.6 0M13 31.8h19M12.2 34.4c5.6 1.2 15 1.2 20.6 0M11.6 36.9c5.9 1.2 15.9 1.2 21.8 0"/></g>`,
  r: `<g class="piece-fill"><path d="M11 9h4.2v2.4h4.7V9h5.2v2.4h4.7V9H34v5.2l-3.2 2.8v12l1.8 2.6v3.6h2.9v3.3h-26v-3.3h2.9v-3.6l1.8-2.6V17L11 14.2V9z"/></g><g class="piece-detail"><path d="M11.8 14.2h21.4M14.5 17h16M14.5 29h16M13 31.8h19M10.4 35.2h24.2"/></g>`,
  b: `<g class="piece-fill"><circle cx="22.5" cy="8.2" r="2.4"/><path d="M15.2 31.8c2.6 2.2 12 2.2 14.6 0 .4-1.3 0-2 0-2 0-2.3-2.3-3.6-2.3-3.6 5.2-1.6 5.6-10.9-5-14.9-10.6 4-10.2 13.3-5 14.9 0 0-2.3 1.3-2.3 3.6 0 0-.4.7 0 2z"/><path d="M9.5 36.2c3.2-.9 9.7.3 13-1.9 3.3 2.2 9.8 1 13 1.9 0 0 1.5.5 2.7 1.8-.6.9-1.5.9-2.7.5-3.2-.9-9.7.4-13-1-3.3 1.4-9.8.1-13 1-1.2.4-2.1.4-2.7-.5 1.2-1.3 2.7-1.8 2.7-1.8z"/></g><g class="piece-detail"><path d="M17.8 26h9.4M15.6 29.8h13.8M22.5 15.8v4.8M20.1 18.2h4.8"/></g>`,
  n: `<g class="piece-fill"><path d="M15 39h22.5c.3-17.8-4.8-27.7-15.1-28.9 0 0 .2-2.6-.9-2.8-1.5.8-2.4 2.7-2.4 2.7h-2s-1.9-3.2-2.9-2.2c0 1 .2 2 .5 3-.1 1.6-1.9 3.5-1.9 3.5s-5.7 9.6-5.7 11.7c0 4.6 3.7 3.8 4.7 3.1 1-.7 1.4-1.6 2.1-1.3.7.3-.2 2.4.7 2.4 1.6 0 3.7-1.4 5.9-3.1 2-1.6 3.9-4.1 4.4-5.7-1.5 5.4-9.2 6.8-9.8 17.6z"/></g><g class="piece-dot"><circle cx="11.4" cy="24.9" r="1"/><ellipse cx="15.7" cy="15.6" rx=".9" ry="1.4" transform="rotate(28 15.7 15.6)"/></g><g class="piece-detail"><path d="M24.2 12.2c5.3 1.9 9.5 8.1 10.6 24.4"/></g>`,
  p: `<g class="piece-fill"><path d="M22.5 9.2c-2.2 0-4 1.8-4 4 0 .9.3 1.7.8 2.4-2 1-3.3 3-3.3 5.4 0 2 .9 3.8 2.4 5-3 1.1-7.2 5.4-7.2 13h22.6c0-7.6-4.2-11.9-7.2-13 1.5-1.2 2.4-3 2.4-5 0-2.4-1.3-4.4-3.3-5.4.5-.7.8-1.5.8-2.4 0-2.2-1.8-4-4-4z"/></g><g class="piece-detail"><path d="M17.2 25.8c3.2 1.2 7.4 1.2 10.6 0"/></g>`
};

function createPieceElement(color, type) {
  const pieceElement = document.createElement("span");
  pieceElement.className = `piece ${color === "w" ? "white" : "black"}`;
  pieceElement.setAttribute("aria-hidden", "true");
  pieceElement.innerHTML = `<svg viewBox="0 0 45 45" focusable="false">${pieceSvgs[type]}</svg>`;
  return pieceElement;
}

function createUiPieceIcon(type) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 45 45");
  svg.setAttribute("class", "ui-piece-icon");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("focusable", "false");
  svg.innerHTML = pieceSvgs[type] ?? pieceSvgs.p;
  return svg;
}

function hydrateUiPieceIcons() {
  document.querySelectorAll("[data-piece-icon]").forEach(slot => {
    const type = slot.dataset.pieceIcon;
    slot.replaceChildren(createUiPieceIcon(type));
  });
}

function generateId() {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `player-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

const puzzleData = [
  { id:"queens-final-strike", title:"Queen's final strike", theme:"Queen mate", difficulty:"Beginner", rating:850, fen:"6k1/5ppp/8/8/8/6K1/3Q4/8 w - - 0 1" },
  { id:"queen-edge", title:"Back-rank rook", theme:"Rook mate", difficulty:"Beginner", rating:920, fen:"6k1/5ppp/8/8/8/8/5PPP/R5K1 w - - 0 1" },
  { id:"queen-corner", title:"Smothered knight", theme:"Knight mate", difficulty:"Beginner", rating:980, fen:"6k1/5ppp/8/8/4n3/8/6PP/6RK b - - 0 1" },
  { id:"queen-lane", title:"Bishop's deadly diagonal", theme:"Bishop mate", difficulty:"Intermediate", rating:1100, fen:"7k/6p1/6KN/8/8/2B5/8/8 w - - 0 1" },
  { id:"queen-net", title:"Arabian mate", theme:"Rook & knight", difficulty:"Intermediate", rating:1220, fen:"7k/R7/5N2/8/8/8/8/6K1 w - - 0 1" },
  { id:"queen-drive", title:"Pawn's royal push", theme:"Pawn mate", difficulty:"Intermediate", rating:1320, fen:"7k/5B1p/5KP1/8/8/8/8/8 w - - 0 1" },
  { id:"queen-quiet-finish", title:"Double rook vs queen", theme:"Double rook", difficulty:"Advanced", rating:1450, fen:"q5k1/5ppp/8/8/8/8/R7/1R4K1 w - - 0 1" },
  { id:"queen-e7", title:"Queen & bishop battery", theme:"Bishop & queen", difficulty:"Advanced", rating:1580, fen:"6k1/5p1p/6pQ/8/8/2B5/q7/6K1 w - - 0 1" },
  { id:"queen-replacement-01", title:"Rook seals the corridor", theme:"Rook mate", difficulty:"Beginner", rating:880, fen:"k7/pp1R4/8/2P5/8/8/8/6K1 w - - 0 1" },
  { id:"queen-replacement-02", title:"Knight traps the corner", theme:"Knight mate", difficulty:"Beginner", rating:940, fen:"kr6/pp6/8/3N4/8/8/8/6K1 w - - 0 1" },
  { id:"queen-replacement-03", title:"Queen & knight strike", theme:"Knight & queen", difficulty:"Beginner", rating:1000, fen:"6k1/5p1p/6p1/7N/8/6Q1/8/6K1 w - - 0 1" },
  { id:"queen-replacement-04", title:"Pawn promotion finish", theme:"Pawn promotion", difficulty:"Beginner", rating:1060, fen:"6k1/P4ppp/8/8/8/8/5PPP/6K1 w - - 0 1" },
  { id:"queen-replacement-05", title:"Bishop & rook crossfire", theme:"Bishop & rook", difficulty:"Intermediate", rating:1140, fen:"6k1/5ppp/8/8/8/8/1B6/3R2K1 w - - 0 1" },
  { id:"queen-replacement-06", title:"Discovered bishop pair", theme:"Bishop pair", difficulty:"Intermediate", rating:1200, fen:"7k/8/5K2/8/4B3/2B5/8/8 w - - 0 1" },
  { id:"queen-replacement-07", title:"Black back-rank rook", theme:"Rook mate", difficulty:"Intermediate", rating:1260, fen:"6k1/5ppp/8/8/8/r7/5PPP/6K1 b - - 0 1" },
  { id:"queen-replacement-08", title:"Queen's back-rank break", theme:"Queen mate", difficulty:"Intermediate", rating:1320, fen:"6k1/5ppp/8/8/8/5Q2/5PPP/6K1 w - - 0 1" },
  { id:"queen-replacement-09", title:"Discovered bishop checkmate", theme:"Minor piece mate", difficulty:"Intermediate", rating:1380, fen:"7k/8/5K1N/8/8/2B5/8/8 w - - 0 1" },
  { id:"queen-replacement-10", title:"Corner rook capture", theme:"Bishop & rook", difficulty:"Advanced", rating:1440, fen:"kr6/pR6/K7/8/8/4B3/8/8 w - - 0 1" },
  { id:"queen-replacement-11", title:"Rook lifts to mate", theme:"Rook & pawn", difficulty:"Advanced", rating:1500, fen:"6rk/5R2/6pK/6P1/8/8/8/8 w - - 0 1" },
  { id:"queen-replacement-12", title:"Queen & bishop strike", theme:"Bishop & queen", difficulty:"Advanced", rating:1560, fen:"6k1/5ppp/8/8/2b5/5q2/5PPP/6K1 b - - 0 1" },
  { id:"queen-replacement-13", title:"Bishop guards the kill", theme:"Bishop mate", difficulty:"Advanced", rating:1620, fen:"6bk/6p1/6KN/8/8/8/1B6/8 w - - 0 1" },
  { id:"queen-replacement-14", title:"Smothered capture", theme:"Knight mate", difficulty:"Advanced", rating:1680, fen:"5bnk/6pp/8/4N3/8/8/8/6K1 w - - 0 1" },
  { id:"queen-replacement-15", title:"Battery on the h-file", theme:"Queen & rook", difficulty:"Advanced", rating:1740, fen:"5rk1/5p1p/6p1/8/7Q/q7/7R/6K1 w - - 0 1" },
  { id:"queen-replacement-16", title:"Double rook squeeze", theme:"Double rook", difficulty:"Advanced", rating:1800, fen:"1k6/7R/8/8/8/8/6R1/6K1 w - - 0 1" }
];
const PUZZLE_IDS = new Set(puzzleData.map(puzzle => puzzle.id));
const ACTIVE_PUZZLE_LIMIT = 8;

function validatePuzzles() {
  for (const puzzle of puzzleData) {
    const position = new Chess(puzzle.fen);
    const kings = position.board().flatMap((rank, row) => rank.flatMap((piece, col) =>
      piece?.type === "k"
        ? [{ color: piece.color, square: `${"abcdefgh"[col]}${8 - row}` }]
        : []
    ));
    if (kings.filter(king => king.color === "w").length !== 1 ||
        kings.filter(king => king.color === "b").length !== 1) {
      throw new Error(`Puzzle "${puzzle.id}" must have exactly one king per side.`);
    }
    if (kings.some(king => position.isAttacked(king.square, king.color === "w" ? "b" : "w"))) {
      throw new Error(`Puzzle "${puzzle.id}" starts with a king already in check.`);
    }
    const hasMateInOne = position.moves({ verbose: true }).some(move => {
      const attempt = new Chess(puzzle.fen);
      attempt.move({ from: move.from, to: move.to, promotion: move.promotion });
      return attempt.isCheckmate();
    });
    if (!hasMateInOne) throw new Error(`Puzzle "${puzzle.id}" has no mate-in-one solution.`);
  }
}
try {
  validatePuzzles();
} catch (error) {
  console.error("Puzzle validation failed:", error);
}

function renderPositionToBoard(board, position) {
  if (!board) return;
  board.replaceChildren();
  position.forEach((rank, row) => rank.forEach((piece, col) => {
    const square = document.createElement("div");
    square.className = `square ${(row + col) % 2 ? "dark" : "light"}`;
    if (piece) square.appendChild(createPieceElement(piece.color, piece.type));
    board.appendChild(square);
  }));
}

function renderHomeLessonBoard(lessonId) {
  const board = document.getElementById("miniBoard");
  if (!board) return;
  const position = new Chess();
  if (lessonId === "sicilian-defense") {
    position.move("e4");
    position.move("c5");
  } else if (lessonId === "spotting-tactics") {
    position.load("r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4");
  } else if (lessonId === "essential-endgames") {
    position.load("8/8/3k4/3P4/3K4/8/8/8 w - - 0 1");
  } else if (lessonId === "strategic-planning") {
    position.load("r1bq1rk1/ppp2ppp/2np1n2/2b1p3/2B1P3/2NP1N2/PPP2PPP/R1BQ1RK1 w - - 4 7");
  }
  renderPositionToBoard(board, position.board());
}

function renderTurnBadge(element, color) {
  if (!element) return;
  const side = color === "w" ? "White" : "Black";
  const dot = document.createElement("span");
  dot.className = `turn-dot ${color === "w" ? "white" : "black"}`;
  dot.setAttribute("aria-hidden", "true");
  element.replaceChildren(dot, document.createTextNode(` ${side} to move`));
}

hydrateUiPieceIcons();
renderHomeLessonBoard("chess-fundamentals");
const todayEl = document.getElementById("todayDate");
if (todayEl) {
  todayEl.textContent = new Date().toLocaleDateString(undefined, { weekday:"long", month:"long", day:"numeric" }).toUpperCase();
}

const gameBoard = document.getElementById("gameBoard");
const gameStatus = document.getElementById("gameStatus");
const moveHistory = document.getElementById("moveHistory");
let game = null;
let selectedSquare = null;
let activeMode = "human-ai";
let activeGameDifficulty = "Medium";
let aiTimer = null;
let lastMove = null;
let gameResultRecorded = false;
let whitePlayerId = null;
let blackPlayerId = null;
let profiles = [];
let activeProfileId = null;
const PROFILE_STORAGE_KEY = "grandmasters-academy-profiles";
const SETTINGS_STORAGE_KEY = "grandmasters-academy-settings";
let activePuzzle = null;
let puzzleGame = null;
let selectedPuzzleSquare = null;
let activeLesson = null;
let activeAnalysisIndex = 0;
let activeAnalysisStep = 0;

function resetMoveHistory() {
  moveHistory.textContent = "Moves will appear here";
}

function askPromotion(color) {
  return new Promise(resolve => {
    const dialog = document.getElementById("promotionDialog");
    const choices = document.getElementById("promotionChoices");
    choices.replaceChildren();
    let settled = false;
    const finish = value => {
      if (settled) return;
      settled = true;
      if (dialog.open) dialog.close();
      resolve(value);
    };
    ["q", "r", "b", "n"].forEach(type => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "promotion-choice";
      btn.append(createPieceElement(color, type), document.createTextNode(pieceNames[type]));
      btn.addEventListener("click", () => finish(type));
      choices.appendChild(btn);
    });
    dialog.oncancel = event => {
      event.preventDefault();
      finish(null);
    };
    dialog.showModal();
  });
}

function renderGameBoard() {
  gameBoard.replaceChildren();
  const position = game ? game.board() : new Chess().board();
  position.forEach((rank, row) => rank.forEach((piece, col) => {
    const squareName = `${"abcdefgh"[col]}${8 - row}`;
    const square = document.createElement("button");
    square.type = "button";
    square.className = `square ${(row + col) % 2 ? "dark" : "light"}`;
    square.dataset.square = squareName;
    square.setAttribute("aria-label", `${piece ? `${piece.color === "w" ? "White" : "Black"} ${pieceNames[piece.type]}` : "Empty"} ${squareName}`);
    if (piece) {
      square.appendChild(createPieceElement(piece.color, piece.type));
    }
    if (selectedSquare === squareName) square.classList.add("selected");
    if (lastMove?.includes(squareName)) square.classList.add("last-move");
    if (selectedSquare && game?.moves({ square: selectedSquare, verbose: true }).some(move => move.to === squareName)) {
      square.classList.add("legal");
    }
    square.addEventListener("click", () => handleSquareClick(squareName));
    gameBoard.appendChild(square);
  }));
}

function updateGameStatus() {
  if (!game) return;
  if (game.isCheckmate()) {
    const winner = game.turn() === "w" ? "Black" : "White";
    gameStatus.textContent = `Checkmate — ${winner} wins!${recordGameResult()}`;
    stopAiTimer();
  } else if (game.isDraw()) {
    gameStatus.textContent = `Draw — the game is over.${recordGameResult()}`;
    stopAiTimer();
  } else {
    const side = game.turn() === "w" ? "White" : "Black";
    const suffix = game.isCheck() ? " — check!" : "";
    gameStatus.textContent = `${side} to move${suffix}`;
  }
  const history = game.history();
  moveHistory.textContent = history.length
    ? history.map((move, index) => (index % 2 === 0 ? `${Math.floor(index / 2) + 1}. ` : "") + move).join(" ")
    : "Moves will appear here";
}

function isHumanTurn() {
  if (!game) return false;
  if (activeMode === "human-human") return true;
  if (activeMode === "human-ai") return game.turn() === "w";
  return false;
}

async function handleSquareClick(square) {
  if (!game || game.isGameOver()) return;
  if (!isHumanTurn()) return;
  const clickedPiece = game.get(square);
  if (selectedSquare === square) {
    selectedSquare = null;
    renderGameBoard();
    return;
  }
  if (selectedSquare) {
    const legalMoves = game.moves({ square: selectedSquare, verbose: true }).filter(move => move.to === square);
    if (legalMoves.length > 0) {
      let promotion = legalMoves[0].promotion ? "q" : undefined;
      if (legalMoves.some(move => move.promotion)) {
        const chosen = await askPromotion(game.turn());
        if (!chosen) return;
        promotion = chosen;
      }
      makeMove({ from: selectedSquare, to: square, promotion });
      return;
    }
  }
  if (clickedPiece && clickedPiece.color === game.turn()) {
    selectedSquare = square;
  } else {
    selectedSquare = null;
  }
  renderGameBoard();
}

function makeMove(move) {
  const played = game.move(move);
  lastMove = [played.from, played.to];
  selectedSquare = null;
  renderGameBoard();
  updateGameStatus();
  if (!game.isGameOver() && (activeMode === "ai-ai" || (activeMode === "human-ai" && game.turn() === "b"))) {
    scheduleAiMove();
  }
}

const pieceMaterialValues = { p:1, n:3, b:3, r:5, q:9, k:0 };
const centerSquares = new Set(["d4", "e4", "d5", "e5"]);

function evaluateBoard(position) {
  let score = 0;
  position.board().forEach(rank => rank.forEach(piece => {
    if (!piece) return;
    score += pieceMaterialValues[piece.type] * (piece.color === "w" ? 1 : -1);
  }));
  return score;
}

function chooseAiMove() {
  const moves = game.moves({ verbose: true });
  const difficulty = activeGameDifficulty;
  if (difficulty === "Easy") return moves[Math.floor(Math.random() * moves.length)];
  const tactical = moves.filter(move => move.captured || move.san.includes("+") || move.san.includes("#"));
  if (difficulty === "Medium") {
    const choices = tactical.length ? tactical : moves;
    return choices[Math.floor(Math.random() * choices.length)];
  }
  const maximizing = game.turn() === "w";
  if (difficulty === "Hard") {
    const scored = moves.map(move => {
      const next = new Chess(game.fen());
      next.move({ from: move.from, to: move.to, promotion: move.promotion });
      if (next.isCheckmate()) return { move, score: 1000 };
      let score = evaluateBoard(next) * (maximizing ? 1 : -1);
      if (move.san.includes("+")) score += 0.6;
      if (centerSquares.has(move.to)) score += 0.2;
      const oppCaptures = next.moves({ verbose: true }).filter(reply => reply.captured === "q" || reply.to === move.to);
      if (oppCaptures.some(reply => pieceMaterialValues[move.piece] > pieceMaterialValues[reply.piece])) {
        score -= pieceMaterialValues[move.piece] * 0.7;
      }
      return { move, score };
    });
    const best = Math.max(...scored.map(candidate => candidate.score));
    const choices = scored.filter(candidate => candidate.score === best);
    return choices[Math.floor(Math.random() * choices.length)].move;
  }
  // Expert: 2-ply minimax with mobility + center + checkmate scoring
  const scored = moves.map(move => {
    const next = new Chess(game.fen());
    next.move({ from: move.from, to: move.to, promotion: move.promotion });
    if (next.isCheckmate()) return { move, score: 10000 };
    if (next.isDraw()) return { move, score: 0 };
    const replies = next.moves({ verbose: true });
    let worstReply = Infinity;
    for (const reply of replies) {
      const after = new Chess(next.fen());
      after.move({ from: reply.from, to: reply.to, promotion: reply.promotion });
      let replyEval;
      if (after.isCheckmate()) replyEval = -10000;
      else if (after.isDraw()) replyEval = 0;
      else {
        replyEval = evaluateBoard(after) * (maximizing ? 1 : -1);
        replyEval += (after.moves().length - replies.length) * 0.02;
        if (centerSquares.has(move.to)) replyEval += 0.15;
      }
      if (replyEval < worstReply) worstReply = replyEval;
    }
    return { move, score: worstReply === Infinity ? evaluateBoard(next) * (maximizing ? 1 : -1) : worstReply };
  });
  const best = Math.max(...scored.map(candidate => candidate.score));
  const choices = scored.filter(candidate => candidate.score === best);
  return choices[Math.floor(Math.random() * choices.length)].move;
}

function scheduleAiMove() {
  stopAiTimer();
  aiTimer = setTimeout(() => {
    if (!game || game.isGameOver()) return;
    makeMove(chooseAiMove());
  }, activeMode === "ai-ai" ? 850 : 550);
}

function stopAiTimer() {
  if (aiTimer) clearTimeout(aiTimer);
  aiTimer = null;
}

function setPlayers() {
  const player = currentProfile();
  const opponent = profiles.find(profile => profile.id === document.getElementById("opponentSelect").value);
  const blackHuman = activeMode === "human-human";
  const whiteIsAi = activeMode === "ai-ai";
  document.getElementById("blackAvatar").textContent = blackHuman ? initials(opponent?.name ?? "Player 2") : "AI";
  document.getElementById("blackName").textContent = blackHuman ? opponent?.name ?? "Add another player" : "Academy Bot";
  document.getElementById("whiteAvatar").textContent = whiteIsAi ? "AI" : initials(player?.name ?? "Player");
  document.getElementById("whiteName").textContent = whiteIsAi ? "Academy Bot" : player?.name ?? "Player";
  document.getElementById("whiteRating").textContent = whiteIsAi ? "White" : `${player?.rating ?? 1200} rating`;
  if (blackHuman) document.getElementById("gameRating").textContent = `${opponent?.rating ?? "—"} rating`;
  else document.getElementById("gameRating").textContent = game ? activeGameDifficulty : document.getElementById("difficultySelect").value;
}

renderGameBoard();

const lessonData = [
  {
    id:"chess-fundamentals", title:"Chess Fundamentals", text:"Meet the pieces and learn how they move.", iconType:"k", level:"Beginner", duration:"5 min",
    sections:[
      { heading:"Every piece has its own move", text:"Rooks travel straight, bishops travel diagonally, and queens can do both. The king moves one square at a time. Pawns move forward but capture diagonally." },
      { heading:"The knight's special hop", text:"A knight moves two squares in one direction and then one square sideways, making an L shape. It is the only piece that can jump over other pieces." },
      { heading:"Keep your king safe", text:"The goal is checkmate: the enemy king is attacked and has no safe escape. You never make a move that leaves your own king in check." }
    ],
    question:"Which piece moves in an L shape and can jump over other pieces?",
    options:["Bishop","Knight","Rook"], answer:1,
    explanation:"Correct! A knight jumps in an L shape and can hop over pieces."
  },
  {
    id:"opening-principles", title:"Opening Principles", text:"Start your game with a clear, safe plan.", iconType:"r", level:"Beginner", duration:"6 min",
    sections:[
      { heading:"Fight for the center", text:"The four central squares are d4, e4, d5, and e5. Pawns and pieces near the center can influence more of the board." },
      { heading:"Bring your pieces into play", text:"Develop your knights and bishops so they can help. Try not to move the same piece again and again while other pieces are still at home." },
      { heading:"Castle to protect your king", text:"Castling moves your king to safety and brings a rook toward the center. Avoid sending your queen out early where smaller pieces can chase it." }
    ],
    question:"Which pair of squares is in the center of the board?",
    options:["a1 and h8","d4 and e4","a4 and h4"], answer:1,
    explanation:"Correct! d4 and e4 are two of the four central squares."
  },
  {
    id:"spotting-tactics", title:"Spotting Tactics", text:"Notice clever moves that win material.", iconType:"n", level:"Intermediate", duration:"7 min",
    sections:[
      { heading:"A fork attacks two targets", text:"A fork is one move that attacks two or more enemy pieces at once. The opponent may save one target, but often cannot save them all." },
      { heading:"A pin holds a piece in place", text:"A pinned piece is in front of a more valuable target. Moving it would expose the king or another valuable piece behind it." },
      { heading:"Look for forcing moves", text:"Before choosing a move, check for checks, captures, and threats. These moves limit the opponent's choices and can reveal tactics." }
    ],
    question:"Your knight attacks the enemy king and queen at the same time. What is this tactic called?",
    options:["A fork","A castle","A stalemate"], answer:0,
    explanation:"Correct! A fork attacks two or more targets with one move."
  },
  {
    id:"sicilian-defense", title:"Sicilian Defense", text:"Understand Black's ambitious reply to 1.e4.", iconType:"b", level:"Intermediate", duration:"8 min",
    sections:[
      { heading:"The first moves", text:"The Sicilian Defense begins 1.e4 c5. Black challenges White's control of the center from the side instead of mirroring White's e-pawn." },
      { heading:"An unbalanced game", text:"The c-pawn trade often gives both sides different plans: White may build in the center, while Black looks for active play on the c-file and queenside." },
      { heading:"Develop before attacking", text:"Both sides still need to develop knights and bishops and protect their kings. Learn the ideas first; exact moves depend on what the other player chooses." }
    ],
    question:"What is Black's defining first reply in the Sicilian Defense after 1.e4?",
    options:["1...e5","1...c5","1...Nf6"], answer:1,
    explanation:"Correct! 1...c5 is the Sicilian Defense."
  },
  {
    id:"essential-endgames", title:"Essential Endgames", text:"Use your king and pawns wisely when few pieces remain.", iconType:"p", level:"Intermediate", duration:"7 min",
    sections:[
      { heading:"The king becomes a helper", text:"When queens and rooks are gone, the king is no longer just someone to hide. Bring it toward the center to support pawns and block the enemy king." },
      { heading:"Support a passed pawn", text:"A passed pawn has no enemy pawn in front of it or on neighboring files to stop it. Advance it with your king nearby so it can promote safely." },
      { heading:"Know the opposition", text:"When kings face each other with one square between them, the player who is not forced to move can often hold the better position. Use this to escort your pawn." }
    ],
    question:"In a king-and-pawn endgame, which piece should you bring toward the center to help your pawns?",
    options:["Your king","Your captured rook","The opponent's king"], answer:0,
    explanation:"Correct! An active king is a powerful helper in the endgame."
  },
  {
    id:"strategic-planning", title:"Strategic Planning", text:"Make a simple plan and improve your position.", iconType:"q", level:"Advanced", duration:"8 min",
    sections:[
      { heading:"Find your least active piece", text:"A useful plan is often to improve your worst-placed piece. Ask where it could become more active, then find a safe route there." },
      { heading:"Look for strong squares", text:"A protected square in enemy territory can be a great home for a knight. Pawns cannot chase it away easily if they have moved past it." },
      { heading:"Make a plan that fits the position", text:"Look at pawn structure, open files, and king safety. Choose one helpful goal and make moves that work together toward it." }
    ],
    question:"If one of your pieces is trapped and doing little, what is a good first planning step?",
    options:["Improve your worst-placed piece","Move every pawn forward","Trade your king"], answer:0,
    explanation:"Correct! Improving your least active piece is a practical way to make progress."
  }
];

function renderLessonLibrary() {
  const list = document.getElementById("lessonList");
  list.replaceChildren();
  lessonData.forEach(lesson => {
    const completed = currentProfile()?.completedLessons.includes(lesson.id) ?? false;
    const tile = document.createElement("button");
    tile.type = "button";
    tile.className = `lesson-tile${completed ? " completed" : ""}`;
    tile.setAttribute("aria-label", `${lesson.title}, ${lesson.level}${completed ? ", completed" : ""}`);
    const icon = document.createElement("span");
    icon.className = "lesson-tile-icon";
    icon.appendChild(createUiPieceIcon(lesson.iconType));
    const title = document.createElement("strong");
    title.textContent = lesson.title;
    const description = document.createElement("span");
    description.className = "lesson-tile-description";
    description.textContent = lesson.text;
    const meta = document.createElement("span");
    meta.className = "lesson-tile-meta";
    meta.textContent = `${lesson.level} · ${lesson.duration}`;
    const progress = document.createElement("span");
    progress.className = "lesson-tile-progress";
    progress.textContent = completed ? "✓ Completed · Review lesson →" : "Open lesson →";
    tile.append(icon, title, description, meta, progress);
    tile.addEventListener("click", () => openLesson(lesson));
    list.appendChild(tile);
  });
}

function openLesson(lesson) {
  if (!currentProfile()) {
    openProfileDialog();
    return;
  }
  activeLesson = lesson;
  document.getElementById("lessonLibrary").hidden = true;
  document.getElementById("lessonDetail").hidden = false;
  const lessonIndex = lessonData.indexOf(lesson);
  document.getElementById("lessonBadge").textContent = `${lesson.level} · ${lesson.duration}`;
  document.getElementById("lessonIcon").replaceChildren(createUiPieceIcon(lesson.iconType));
  document.getElementById("lessonNumber").textContent = `LESSON ${lessonIndex + 1} OF ${lessonData.length}`;
  document.getElementById("lessonTitle").textContent = lesson.title;
  document.getElementById("lessonIntro").textContent = lesson.text;

  const sections = document.getElementById("lessonSections");
  sections.replaceChildren();
  lesson.sections.forEach(section => {
    const block = document.createElement("section");
    const heading = document.createElement("h3");
    heading.textContent = section.heading;
    const content = document.createElement("p");
    content.textContent = section.text;
    block.append(heading, content);
    sections.appendChild(block);
  });

  document.getElementById("lessonQuestion").textContent = lesson.question;
  const choices = document.getElementById("lessonChoices");
  choices.replaceChildren();
  lesson.options.forEach((option, index) => {
    const choice = document.createElement("button");
    choice.type = "button";
    choice.className = "lesson-choice";
    choice.textContent = option;
    choice.addEventListener("click", () => answerLesson(index));
    choices.appendChild(choice);
  });
  const completed = currentProfile().completedLessons.includes(lesson.id);
  const feedback = document.getElementById("lessonFeedback");
  feedback.className = "lesson-feedback";
  feedback.textContent = completed ? "You've completed this lesson. Try the quick check again or continue." : "Choose an answer to check what you learned.";
  const nextButton = document.getElementById("nextLesson");
  nextButton.hidden = !completed;
  updateNextLessonButton();
  document.querySelector('.nav-item[data-view="lessons"]').click();
}

function updateNextLessonButton() {
  const index = lessonData.indexOf(activeLesson);
  document.getElementById("nextLesson").textContent = index < lessonData.length - 1 ? "Next lesson →" : "Back to lessons";
}

function answerLesson(answerIndex) {
  if (!activeLesson) return;
  const feedback = document.getElementById("lessonFeedback");
  if (answerIndex !== activeLesson.answer) {
    feedback.className = "lesson-feedback incorrect";
    feedback.textContent = "Not quite. Think it over and choose another answer.";
    return;
  }

  feedback.className = "lesson-feedback correct";
  feedback.textContent = activeLesson.explanation;
  const profile = currentProfile();
  if (!profile.completedLessons.includes(activeLesson.id)) {
    const completedLessons = [...profile.completedLessons, activeLesson.id];
    const nextProfiles = profiles.map(savedProfile => savedProfile.id === profile.id
      ? { ...savedProfile, completedLessons, lessons: completedLessons.length }
      : savedProfile
    );
    if (!persistProfiles(nextProfiles)) {
      feedback.className = "lesson-feedback incorrect";
      feedback.textContent = "Correct answer, but lesson progress could not be saved.";
      return;
    }
    profiles = nextProfiles;
    renderProfiles();
    feedback.className = "lesson-feedback correct";
    feedback.textContent = `${activeLesson.explanation} Lesson completed!`;
  }
  document.getElementById("nextLesson").hidden = false;
}

function leaveLessonDetail() {
  activeLesson = null;
  document.getElementById("lessonDetail").hidden = true;
  document.getElementById("lessonLibrary").hidden = false;
}

function continueToNextLesson() {
  if (!activeLesson) return;
  const nextIndex = lessonData.indexOf(activeLesson) + 1;
  if (nextIndex < lessonData.length) openLesson(lessonData[nextIndex]);
  else leaveLessonDetail();
}

function renderPuzzlePreview(board, puzzle) {
  renderPositionToBoard(board, new Chess(puzzle.fen).board());
}

function renderPuzzleLibrary() {
  const grid = document.getElementById("puzzleGrid");
  if (!grid) return;
  const archivedIds = new Set(currentProfile()?.solvedPuzzles ?? []);
  const activePuzzles = puzzleData.filter(puzzle => !archivedIds.has(puzzle.id)).slice(0, ACTIVE_PUZZLE_LIMIT);
  const archivedPuzzles = puzzleData.filter(puzzle => archivedIds.has(puzzle.id));
  const dailyPuzzle = activePuzzles[0] ?? null;
  const dailyBoard = document.getElementById("puzzleBoard");
  dailyBoard.replaceChildren();
  renderPuzzlePreview(dailyBoard, dailyPuzzle ?? puzzleData[0]);
  const dailyGame = new Chess((dailyPuzzle ?? puzzleData[0]).fen);
  renderTurnBadge(document.getElementById("dailyPuzzleTurnBadge"), dailyGame.turn());
  document.getElementById("dailyPuzzleTitle").textContent = dailyPuzzle ? dailyPuzzle.title : "All puzzles solved!";
  document.getElementById("dailyPuzzleRating").textContent = dailyPuzzle ? String(dailyPuzzle.rating) : "✓";
  document.getElementById("solvePuzzle").textContent = dailyPuzzle ? "Solve puzzle →" : "Browse archive →";
  grid.replaceChildren();
  if (activePuzzles.length === 0) {
    const empty = document.createElement("p");
    empty.className = "puzzle-library-empty";
    empty.textContent = "You've solved every available puzzle. Check your archive for completed challenges.";
    grid.appendChild(empty);
  } else {
    activePuzzles.forEach(puzzle => grid.appendChild(createPuzzleCard(puzzle, false)));
  }

  const archiveGrid = document.getElementById("puzzleArchiveGrid");
  archiveGrid.replaceChildren();
  archivedPuzzles.forEach(puzzle => archiveGrid.appendChild(createPuzzleCard(puzzle, true)));
  document.getElementById("archiveCount").textContent = `${archivedPuzzles.length} solved`;
  document.getElementById("puzzleArchiveEmpty").hidden = archivedPuzzles.length > 0;
}

function createPuzzleCard(puzzle, archived) {
  const card = document.createElement("button");
  card.type = "button";
  card.className = `puzzle-tile${archived ? " solved" : ""}`;
  card.setAttribute("aria-label", `${puzzle.title}, ${puzzle.difficulty}, ${archived ? "archived" : "10 puzzle points"}`);
  const preview = document.createElement("div");
  preview.className = "board-grid puzzle-preview";
  renderPuzzlePreview(preview, puzzle);
  const heading = document.createElement("strong");
  heading.textContent = puzzle.title;
  const details = document.createElement("span");
  details.textContent = `${puzzle.theme} · ${puzzle.rating}`;
  const reward = document.createElement("span");
  reward.className = "puzzle-tile-reward";
  reward.textContent = archived ? "✓ Archived" : "★ +10 points";
  card.append(preview, heading, details, reward);
  card.addEventListener("click", () => openPuzzle(puzzle));
  return card;
}

const toast = document.getElementById("toast");
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 2200);
}

function loadProfiles() {
  const saved = localStorage.getItem(PROFILE_STORAGE_KEY);
  if (!saved) return;
  try {
    const data = JSON.parse(saved);
    if (!Array.isArray(data.profiles)) throw new Error("Saved player profiles are invalid.");
    profiles = data.profiles.filter(profile =>
      typeof profile.id === "string" &&
      typeof profile.name === "string" &&
      Number.isFinite(profile.rating)
    ).map(profile => {
      const completedLessons = Array.isArray(profile.completedLessons)
        ? [...new Set(profile.completedLessons.filter(id => typeof id === "string" && lessonData.some(lesson => lesson.id === id)))]
        : [];
      const solvedPuzzles = Array.isArray(profile.solvedPuzzles)
        ? [...new Set(profile.solvedPuzzles.filter(id => typeof id === "string" && PUZZLE_IDS.has(id)))]
        : [];
      const gamesHistory = Array.isArray(profile.gamesHistory)
        ? profile.gamesHistory.filter(entry => entry && typeof entry.id === "string" && Array.isArray(entry.moves))
        : [];
      return {
        id: profile.id,
        name: profile.name,
        rating: profile.rating,
        games: Number.isInteger(profile.games) ? profile.games : gamesHistory.length,
        wins: Number.isInteger(profile.wins) ? profile.wins : 0,
        lessons: completedLessons.length,
        completedLessons,
        puzzlePoints: Number.isInteger(profile.puzzlePoints) ? profile.puzzlePoints : solvedPuzzles.length * 10,
        solvedPuzzles,
        gamesHistory
      };
    });
    activeProfileId = data.activeProfileId;
  } catch (error) {
    console.error("Could not load saved player profiles.", error);
    showToast("Saved player profiles could not be loaded.");
    profiles = [];
    activeProfileId = null;
  }
  if (!profiles.some(profile => profile.id === activeProfileId)) {
    activeProfileId = profiles[0]?.id ?? null;
  }
}

function persistProfiles(nextProfiles, nextActiveProfileId = activeProfileId) {
  try {
    localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify({
      profiles: nextProfiles,
      activeProfileId: nextActiveProfileId
    }));
    return true;
  } catch (error) {
    console.error("Could not save player profiles.", error);
    showToast("Player changes could not be saved in this browser.");
    return false;
  }
}

function initials(name) {
  return name.trim().split(/\s+/).slice(0, 2).map(part => part[0]).join("").toUpperCase();
}

function currentProfile() {
  return profiles.find(profile => profile.id === activeProfileId) ?? null;
}

function renderLeaderboard() {
  const leaderboard = document.getElementById("leaderboard");
  leaderboard.replaceChildren();
  const sorted = [...profiles].sort((a, b) => b.rating - a.rating || a.name.localeCompare(b.name));
  if (sorted.length === 0) {
    const empty = document.createElement("p");
    empty.className = "leaderboard-empty";
    empty.textContent = "Create a player profile to start the leaderboard.";
    leaderboard.appendChild(empty);
    return;
  }
  sorted.forEach((profile, index) => {
    const row = document.createElement("div");
    row.className = `leader-row${profile.id === activeProfileId ? " current" : ""}`;
    const rank = document.createElement("span");
    rank.className = `rank${index < 3 ? ` ${["gold", "silver", "bronze"][index]}` : ""}`;
    rank.textContent = String(index + 1);
    const avatar = document.createElement("div");
    avatar.className = "mini-avatar";
    avatar.textContent = initials(profile.name);
    const name = document.createElement("strong");
    name.textContent = profile.name;
    const rating = document.createElement("span");
    rating.className = "points";
    rating.textContent = `${profile.rating} rating`;
    row.append(rank, avatar, name, rating);
    leaderboard.appendChild(row);
  });
}

function renderProfiles() {
  const selectedProfile = currentProfile();
  const profileSelect = document.getElementById("profileSelect");
  profileSelect.replaceChildren();
  profiles.forEach(profile => {
    const option = document.createElement("option");
    option.value = profile.id;
    option.textContent = profile.name;
    profileSelect.appendChild(option);
  });
  profileSelect.value = activeProfileId ?? "";
  profileSelect.disabled = profiles.length < 2;

  document.getElementById("profileAvatar").textContent = selectedProfile ? initials(selectedProfile.name) : "?";
  document.getElementById("currentProfileName").textContent = selectedProfile?.name ?? "No player";
  document.getElementById("currentProfileRating").textContent = selectedProfile ? `${selectedProfile.rating} rating` : "Create a profile";
  document.getElementById("topRating").textContent = selectedProfile ? String(selectedProfile.rating) : "—";
  document.getElementById("greetingName").textContent = selectedProfile?.name ?? "player";
  document.getElementById("lessonsCount").textContent = String(selectedProfile?.completedLessons.length ?? 0);
  document.getElementById("puzzlesCount").textContent = String(selectedProfile?.solvedPuzzles.length ?? 0);
  document.getElementById("gamesCount").textContent = String(selectedProfile?.games ?? 0);
  document.getElementById("puzzlePointsTotal").textContent = String(selectedProfile?.puzzlePoints ?? 0);
  const progressPct = Math.round(((selectedProfile?.completedLessons.length ?? 0) / lessonData.length) * 100);
  document.getElementById("homeLessonProgress").style.width = `${progressPct}%`;
  const nextHomeLesson = lessonData.find(lesson => !selectedProfile?.completedLessons.includes(lesson.id)) ?? lessonData[0];
  document.getElementById("homeLessonTitle").textContent = nextHomeLesson.title;
  document.getElementById("homeLessonLevel").textContent = nextHomeLesson.level;
  document.getElementById("homeLessonText").textContent = nextHomeLesson.text;
  document.getElementById("homeLessonDuration").textContent = `◷ ${nextHomeLesson.duration}`;
  document.getElementById("homeLessonCheck").textContent = "⚑ 1 quick check";
  renderHomeLessonBoard(nextHomeLesson.id);
  document.getElementById("statsSummary").textContent = selectedProfile
    ? `${selectedProfile.completedLessons.length}/${lessonData.length} lessons · ${selectedProfile.solvedPuzzles.length}/${puzzleData.length} puzzles · ${selectedProfile.wins} wins`
    : "Play games, solve puzzles, and complete lessons to track your progress.";

  const opponentSelect = document.getElementById("opponentSelect");
  opponentSelect.replaceChildren();
  const opponents = profiles.filter(profile => profile.id !== activeProfileId);
  if (opponents.length === 0) {
    const option = document.createElement("option");
    option.value = "";
    option.textContent = "Add another player first";
    opponentSelect.appendChild(option);
    opponentSelect.disabled = true;
  } else {
    opponents.forEach(profile => {
      const option = document.createElement("option");
      option.value = profile.id;
      option.textContent = `${profile.name} (${profile.rating})`;
      opponentSelect.appendChild(option);
    });
    opponentSelect.disabled = false;
  }
  renderLeaderboard();
  renderLessonLibrary();
  renderPuzzleLibrary();
  renderAnalysis();
  renderNotifications();
  setPlayers();
}

function renderAnalysis() {
  const empty = document.getElementById("analysisEmpty");
  const content = document.getElementById("analysisContent");
  const history = currentProfile()?.gamesHistory ?? [];
  if (history.length === 0) {
    empty.hidden = false;
    content.hidden = true;
    return;
  }
  empty.hidden = true;
  content.hidden = false;
  if (activeAnalysisIndex >= history.length) activeAnalysisIndex = 0;
  const entry = history[activeAnalysisIndex];
  if (activeAnalysisStep > entry.moves.length) activeAnalysisStep = entry.moves.length;

  const list = document.getElementById("savedGamesList");
  list.replaceChildren();
  history.forEach((item, index) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `saved-game-item${index === activeAnalysisIndex ? " active" : ""}`;
    const label = document.createElement("strong");
    label.textContent = `vs ${item.opponent}`;
    const meta = document.createElement("span");
    meta.textContent = `${item.outcome} · ${item.moves.length} ply`;
    btn.append(label, meta);
    btn.addEventListener("click", () => {
      activeAnalysisIndex = index;
      activeAnalysisStep = item.moves.length;
      renderAnalysis();
    });
    list.appendChild(btn);
  });

  const replay = new Chess();
  for (let i = 0; i < activeAnalysisStep; i++) replay.move(entry.moves[i]);
  renderPositionToBoard(document.getElementById("analysisBoard"), replay.board());
  document.getElementById("analysisStepLabel").textContent =
    activeAnalysisStep === 0 ? "Start" : `${activeAnalysisStep} / ${entry.moves.length}`;
  document.getElementById("analysisStart").disabled = activeAnalysisStep === 0;
  document.getElementById("analysisPrev").disabled = activeAnalysisStep === 0;
  document.getElementById("analysisNext").disabled = activeAnalysisStep === entry.moves.length;
  document.getElementById("analysisEnd").disabled = activeAnalysisStep === entry.moves.length;

  const result = document.getElementById("analysisResult");
  result.className = `game-result${entry.outcome === "Win" ? " win" : entry.outcome === "Loss" ? " loss" : ""}`;
  result.replaceChildren();
  const badge = document.createElement("span");
  badge.textContent = entry.outcome.toUpperCase();
  const heading = document.createElement("strong");
  heading.textContent = `${entry.whiteName} vs ${entry.blackName}`;
  const detail = document.createElement("small");
  detail.textContent = `${entry.modeLabel} · ${entry.date}`;
  result.append(badge, heading, detail);

  const movesEl = document.getElementById("analysisMoves");
  movesEl.textContent = entry.moves.length
    ? entry.moves.map((mv, i) => (i % 2 === 0 ? `${Math.floor(i / 2) + 1}. ` : "") + mv).join(" ")
    : "No moves recorded.";
}

function renderNotifications() {
  const list = document.getElementById("notificationsList");
  const dot = document.getElementById("notificationsDot");
  if (!list || !dot) return;
  const profile = currentProfile();
  const items = [];
  if (!profile) {
    items.push("Create a player profile to save lessons, puzzles, and match ratings.");
  } else {
    const remainingPuzzles = puzzleData.length - profile.solvedPuzzles.length;
    const remainingLessons = lessonData.length - profile.completedLessons.length;
    if (remainingPuzzles > 0) items.push(`${remainingPuzzles} mate-in-one puzzles ready to solve (+10 pts each).`);
    else items.push("All puzzles solved! Replay any challenge from your archive.");
    if (remainingLessons > 0) items.push(`${remainingLessons} lesson${remainingLessons === 1 ? "" : "s"} remaining in your curriculum.`);
    else items.push("Curriculum complete! Great work mastering all lessons.");
    if (profile.gamesHistory.length > 0) items.push(`${profile.gamesHistory.length} saved game${profile.gamesHistory.length === 1 ? "" : "s"} available in Game analysis.`);
  }
  list.replaceChildren();
  items.forEach(text => {
    const li = document.createElement("li");
    li.textContent = text;
    list.appendChild(li);
  });
  dot.hidden = !profile || (profile.solvedPuzzles.length === puzzleData.length && profile.completedLessons.length === lessonData.length);
}

function applyBoardTheme(theme) {
  const valid = ["classic", "slate", "walnut"].includes(theme) ? theme : "classic";
  document.documentElement.dataset.boardTheme = valid;
  const select = document.getElementById("boardThemeSelect");
  if (select) select.value = valid;
  try {
    localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify({ boardTheme: valid }));
  } catch (error) {
    console.error("Could not save settings.", error);
  }
}

function loadSettings() {
  try {
    const raw = localStorage.getItem(SETTINGS_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    applyBoardTheme(parsed.boardTheme ?? "classic");
  } catch {
    applyBoardTheme("classic");
  }
}

function renderPuzzleBoard() {
  const board = document.getElementById("puzzleActiveBoard");
  board.replaceChildren();
  if (!puzzleGame) return;
  const position = puzzleGame.board();
  position.forEach((rank, row) => rank.forEach((piece, col) => {
    const squareName = `${"abcdefgh"[col]}${8 - row}`;
    const square = document.createElement("button");
    square.type = "button";
    square.className = `square ${(row + col) % 2 ? "dark" : "light"}`;
    square.dataset.square = squareName;
    square.setAttribute("aria-label", `${piece ? `${piece.color === "w" ? "White" : "Black"} ${pieceNames[piece.type]}` : "Empty"} ${squareName}`);
    if (piece) {
      square.appendChild(createPieceElement(piece.color, piece.type));
    }
    if (selectedPuzzleSquare === squareName) square.classList.add("selected");
    if (selectedPuzzleSquare && puzzleGame.moves({ square: selectedPuzzleSquare, verbose: true }).some(move => move.to === squareName)) {
      square.classList.add("legal");
    }
    square.addEventListener("click", () => handlePuzzleSquareClick(squareName));
    board.appendChild(square);
  }));
}

function setPuzzleStatus(message, tone = "neutral") {
  const status = document.getElementById("puzzleStatus");
  status.textContent = message;
  status.classList.remove("success", "try-again", "error");
  if (tone !== "neutral") status.classList.add(tone);
}

function openPuzzle(puzzle) {
  if (!currentProfile()) {
    openProfileDialog();
    return;
  }
  activePuzzle = puzzle;
  puzzleGame = new Chess(puzzle.fen);
  selectedPuzzleSquare = null;
  document.getElementById("puzzleLibrary").hidden = true;
  document.getElementById("puzzleChallenge").hidden = false;
  document.getElementById("puzzleDifficulty").textContent = `${puzzle.difficulty} · ${puzzle.rating}`;
  document.getElementById("puzzleTitle").textContent = puzzle.title;
  document.getElementById("puzzleDescription").textContent = `Find checkmate in one move. Theme: ${puzzle.theme}.`;
  renderTurnBadge(document.getElementById("puzzleTurnBadge"), puzzleGame.turn());
  const kingSquares = puzzleGame.board().flatMap((rank, row) => rank.flatMap((piece, col) =>
    piece?.type === "k"
      ? [{ color: piece.color, square: `${"abcdefgh"[col]}${8 - row}` }]
      : []
  ));
  const whiteKing = kingSquares.find(king => king.color === "w");
  const blackKing = kingSquares.find(king => king.color === "b");
  document.getElementById("puzzleKingStatus").textContent =
    `White king ${whiteKing.square} · Black king ${blackKing.square} · Neither king is in check.`;
  const solved = currentProfile().solvedPuzzles.includes(puzzle.id);
  setPuzzleStatus(solved
    ? "You've already solved this puzzle. Replay it for practice—no repeat points."
    : "Find a checkmate in one move. A correct new solve earns 10 puzzle points.");
  renderPuzzleBoard();
  document.querySelector('[data-view="puzzles"]').click();
}

async function handlePuzzleSquareClick(squareName) {
  if (!puzzleGame || puzzleGame.isGameOver()) return;
  const piece = puzzleGame.get(squareName);
  if (selectedPuzzleSquare === squareName) {
    selectedPuzzleSquare = null;
    setPuzzleStatus(`Selection cleared. Select a ${puzzleGame.turn() === "w" ? "White" : "Black"} piece to try a move.`);
    renderPuzzleBoard();
    return;
  }
  if (selectedPuzzleSquare) {
    const legalMoves = puzzleGame.moves({ square: selectedPuzzleSquare, verbose: true }).filter(candidate => candidate.to === squareName);
    if (legalMoves.length > 0) {
      let promotion = legalMoves[0].promotion ? "q" : undefined;
      if (legalMoves.some(candidate => candidate.promotion)) {
        const chosen = await askPromotion(puzzleGame.turn());
        if (!chosen) return;
        promotion = chosen;
      }
      const attempt = new Chess(puzzleGame.fen());
      const played = attempt.move({ from: selectedPuzzleSquare, to: squareName, promotion });
      selectedPuzzleSquare = null;
      if (attempt.isCheckmate()) {
        puzzleGame = attempt;
        renderPuzzleBoard();
        finishPuzzle(played.san);
      } else {
        setPuzzleStatus("That is a legal move, but not the mate-in-one answer. Try another move.", "try-again");
        renderPuzzleBoard();
      }
      return;
    }
    if (piece?.color === puzzleGame.turn()) {
      selectedPuzzleSquare = squareName;
      setPuzzleStatus(`Selected ${piece.color === "w" ? "White" : "Black"} ${pieceNames[piece.type]} on ${squareName}. Choose a highlighted square.`);
      renderPuzzleBoard();
      return;
    }
    setPuzzleStatus(`Illegal move: ${selectedPuzzleSquare} to ${squareName}. Choose one of the highlighted legal squares.`, "error");
    renderPuzzleBoard();
    return;
  }
  selectedPuzzleSquare = piece?.color === puzzleGame.turn() ? squareName : null;
  setPuzzleStatus(selectedPuzzleSquare
    ? `Selected ${piece.color === "w" ? "White" : "Black"} ${pieceNames[piece.type]} on ${squareName}. Choose a highlighted square.`
    : `Select a ${puzzleGame.turn() === "w" ? "White" : "Black"} piece to try a move.`);
  renderPuzzleBoard();
}

function finishPuzzle(moveSan) {
  const profile = currentProfile();
  if (!profile) return;
  if (profile.solvedPuzzles.includes(activePuzzle.id)) {
    setPuzzleStatus(`Correct! ${moveSan} is checkmate. Nice replay—no repeat points awarded.`, "success");
    return;
  }
  const nextProfiles = profiles.map(savedProfile => savedProfile.id === profile.id
    ? {
        ...savedProfile,
        puzzlePoints: savedProfile.puzzlePoints + 10,
        solvedPuzzles: [...savedProfile.solvedPuzzles, activePuzzle.id]
      }
    : savedProfile
  );
  if (!persistProfiles(nextProfiles)) {
    setPuzzleStatus("Puzzle solved, but the points could not be saved.", "error");
    return;
  }
  profiles = nextProfiles;
  renderProfiles();
  setPuzzleStatus(`Solved and archived! ${moveSan} is checkmate. You earned 10 puzzle points.`, "success");
}

function resetPuzzle() {
  if (!activePuzzle) return;
  puzzleGame = new Chess(activePuzzle.fen);
  selectedPuzzleSquare = null;
  const solved = currentProfile()?.solvedPuzzles.includes(activePuzzle.id) ?? false;
  setPuzzleStatus(solved
    ? "Board reset. Practice mode: this puzzle is already solved, so no extra points are available."
    : "Puzzle reset. Find checkmate in one move; a correct solution earns 10 points.");
  renderPuzzleBoard();
}

function showNextPuzzle() {
  if (!activePuzzle) return;
  const index = puzzleData.findIndex(puzzle => puzzle.id === activePuzzle.id);
  const solvedIds = new Set(currentProfile()?.solvedPuzzles ?? []);
  for (let offset = 1; offset <= puzzleData.length; offset++) {
    const candidate = puzzleData[(index + offset) % puzzleData.length];
    if (!solvedIds.has(candidate.id)) {
      openPuzzle(candidate);
      return;
    }
  }
  setPuzzleStatus("You've solved every available puzzle. Check the archive for your completed challenges.", "success");
}

function configureProfileDialog() {
  const dialog = document.getElementById("profileDialog");
  document.getElementById("profileDialogTitle").textContent =
    profiles.length === 0 ? "Create your first player" : "Add a player";
  document.getElementById("profileDialogCopy").textContent =
    profiles.length === 0
      ? "Create a player profile to get started. Every new player begins at a 1200 rating."
      : "Add another local player. Every new player begins at a 1200 rating.";
  document.getElementById("saveProfile").textContent = profiles.length === 0 ? "Create player" : "Add player";
  document.getElementById("cancelProfile").hidden = profiles.length === 0;
  document.getElementById("profileError").textContent = "";
  document.getElementById("profileName").value = "";
  dialog.showModal();
  document.getElementById("profileName").focus();
}

function ratingChange(rating, opponentRating, score) {
  const expected = 1 / (1 + 10 ** ((opponentRating - rating) / 400));
  return Math.round(32 * (score - expected));
}

function recordGameResult() {
  if (gameResultRecorded) return "";
  gameResultRecorded = true;
  if (!whitePlayerId) return "";

  const draw = game.isDraw();
  const whiteScore = draw ? 0.5 : game.turn() === "w" ? 0 : 1;
  const moves = game.history();
  const participants = [{ id: whitePlayerId, score: whiteScore }];
  if (blackPlayerId) participants.push({ id: blackPlayerId, score: 1 - whiteScore });
  else if (activeMode === "human-ai") {
    const aiRatings = { Easy:800, Medium:1200, Hard:1600, Expert:2000 };
    participants[0].opponentRating = aiRatings[activeGameDifficulty];
  }

  const whiteName = document.getElementById("whiteName").textContent;
  const blackName = document.getElementById("blackName").textContent;
  const modeLabel = activeMode === "human-human" ? "Human vs Human" : `Human vs AI (${activeGameDifficulty})`;
  const dateLabel = new Date().toLocaleDateString(undefined, { month:"short", day:"numeric" });
  const previousRating = currentProfile()?.rating;
  const nextProfiles = profiles.map(profile => {
    const result = participants.find(participant => participant.id === profile.id);
    if (!result) return profile;
    const opponentRating = result.opponentRating ??
      profiles.find(opponent => participants.some(participant => participant.id === opponent.id && opponent.id !== profile.id))?.rating;
    if (opponentRating === undefined) return profile;
    const change = ratingChange(profile.rating, opponentRating, result.score);
    const opponent = profile.id === whitePlayerId ? blackName : whiteName;
    const outcome = result.score === 1 ? "Win" : result.score === 0 ? "Loss" : "Draw";
    const historyEntry = { id: generateId(), whiteName, blackName, opponent, outcome, modeLabel, date: dateLabel, moves };
    return {
      ...profile,
      rating: profile.rating + change,
      games: profile.games + 1,
      wins: profile.wins + (result.score === 1 ? 1 : 0),
      gamesHistory: [historyEntry, ...(profile.gamesHistory ?? [])].slice(0, 20)
    };
  });
  if (!persistProfiles(nextProfiles)) return " Result could not be saved.";
  profiles = nextProfiles;
  activeAnalysisIndex = 0;
  activeAnalysisStep = moves.length;
  renderProfiles();
  const updatedPlayer = currentProfile();
  if (!updatedPlayer) return "";
  const change = updatedPlayer.rating - (previousRating ?? updatedPlayer.rating);
  const changeText = change > 0 ? `+${change}` : String(change);
  return ` Rating ${updatedPlayer.rating} (${changeText}).`;
}

function openProfileDialog() {
  const dialog = document.getElementById("profileDialog");
  if (!dialog.open) configureProfileDialog();
}

loadSettings();
loadProfiles();

document.getElementById("profileForm").addEventListener("submit", event => {
  event.preventDefault();
  const name = document.getElementById("profileName").value.trim();
  const error = document.getElementById("profileError");
  if (!name) {
    error.textContent = "Enter a player name to continue.";
    return;
  }
  if (profiles.some(profile => profile.name.toLocaleLowerCase() === name.toLocaleLowerCase())) {
    error.textContent = "A player with that name already exists.";
    return;
  }
  const profile = {
    id: generateId(),
    name,
    rating: 1200,
    games: 0,
    wins: 0,
    lessons: 0,
    completedLessons: [],
    puzzlePoints: 0,
    solvedPuzzles: [],
    gamesHistory: []
  };
  const nextProfiles = [...profiles, profile];
  if (!persistProfiles(nextProfiles, profile.id)) return;
  profiles = nextProfiles;
  activeProfileId = profile.id;
  renderProfiles();
  document.getElementById("profileDialog").close();
  showToast(`${name} created with a 1200 rating.`);
});

document.getElementById("cancelProfile").addEventListener("click", () => {
  if (profiles.length > 0) document.getElementById("profileDialog").close();
});
document.getElementById("profileDialog").addEventListener("cancel", event => {
  if (profiles.length === 0) event.preventDefault();
});
document.getElementById("addUser").addEventListener("click", openProfileDialog);
document.getElementById("profileSelect").addEventListener("change", event => {
  const nextProfileId = event.target.value;
  if (!nextProfileId || nextProfileId === activeProfileId) return;
  if (!persistProfiles(profiles, nextProfileId)) {
    event.target.value = activeProfileId;
    return;
  }
  activeProfileId = nextProfileId;
  activeAnalysisIndex = 0;
  activeAnalysisStep = 0;
  if (activePuzzle) {
    activePuzzle = null;
    puzzleGame = null;
    selectedPuzzleSquare = null;
    document.getElementById("puzzleChallenge").hidden = true;
    document.getElementById("puzzleLibrary").hidden = false;
  }
  if (activeLesson) leaveLessonDetail();
  if (game && !game.isGameOver()) {
    stopAiTimer();
    game = null;
    selectedSquare = null;
    lastMove = null;
    renderGameBoard();
    resetMoveHistory();
    gameStatus.textContent = "Player changed. Start a new game to continue.";
  }
  renderProfiles();
});
document.getElementById("opponentSelect").addEventListener("change", () => {
  if (game && !game.isGameOver()) {
    stopAiTimer();
    game = null;
    selectedSquare = null;
    lastMove = null;
    renderGameBoard();
    resetMoveHistory();
    gameStatus.textContent = "Second player changed. Start a new game to continue.";
  }
  setPlayers();
});

if (profiles.length === 0) openProfileDialog();
else renderProfiles();

document.querySelectorAll("button[data-view]").forEach(button => {
  button.addEventListener("click", () => {
    const view = button.dataset.view;
    document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
    document.getElementById(`${view}-view`).classList.add("active");
    document.querySelectorAll(".nav-item").forEach(n => n.classList.toggle("active", n.dataset.view === view));
  });
});
document.getElementById("continueLesson").addEventListener("click", () => {
  const nextLesson = lessonData.find(lesson => !currentProfile()?.completedLessons.includes(lesson.id)) ?? lessonData[0];
  openLesson(nextLesson);
});
document.getElementById("startLesson").addEventListener("click", () => {
  const nextLesson = lessonData.find(lesson => !currentProfile()?.completedLessons.includes(lesson.id)) ?? lessonData[0];
  openLesson(nextLesson);
});
document.getElementById("backToLessons").addEventListener("click", leaveLessonDetail);
document.getElementById("nextLesson").addEventListener("click", continueToNextLesson);
document.getElementById("solvePuzzle").addEventListener("click", () => {
  const nextPuzzle = puzzleData.find(puzzle => !currentProfile()?.solvedPuzzles.includes(puzzle.id));
  if (nextPuzzle) {
    openPuzzle(nextPuzzle);
  } else {
    document.querySelector('.nav-item[data-view="puzzles"]').click();
    const archive = document.getElementById("puzzleArchive");
    const toggle = document.getElementById("togglePuzzleArchive");
    archive.hidden = false;
    toggle.setAttribute("aria-expanded", "true");
    toggle.classList.add("expanded");
  }
});
document.getElementById("viewProgressDetails").addEventListener("click", () => {
  document.querySelector('.nav-item[data-view="analysis"]').click();
});
document.getElementById("openSettings").addEventListener("click", () => {
  document.getElementById("settingsDialog").showModal();
});
document.getElementById("closeSettings").addEventListener("click", () => {
  document.getElementById("settingsDialog").close();
});
document.getElementById("boardThemeSelect").addEventListener("change", event => {
  applyBoardTheme(event.target.value);
});
document.getElementById("resetProfileProgress").addEventListener("click", () => {
  const profile = currentProfile();
  if (!profile) {
    showToast("Create a player profile first.");
    return;
  }
  const nextProfiles = profiles.map(saved => saved.id === profile.id
    ? { ...saved, rating:1200, games:0, wins:0, lessons:0, completedLessons:[], puzzlePoints:0, solvedPuzzles:[], gamesHistory:[] }
    : saved
  );
  if (!persistProfiles(nextProfiles)) return;
  profiles = nextProfiles;
  activeAnalysisIndex = 0;
  activeAnalysisStep = 0;
  renderProfiles();
  document.getElementById("settingsDialog").close();
  showToast(`Progress reset for ${profile.name}.`);
});
document.getElementById("notificationsBtn").addEventListener("click", event => {
  const panel = document.getElementById("notificationsPanel");
  const open = panel.hidden;
  panel.hidden = !open;
  event.currentTarget.setAttribute("aria-expanded", String(open));
});
document.addEventListener("click", event => {
  const wrap = event.target.closest?.(".notification-wrap");
  const panel = document.getElementById("notificationsPanel");
  if (!wrap && panel && !panel.hidden) {
    panel.hidden = true;
    document.getElementById("notificationsBtn").setAttribute("aria-expanded", "false");
  }
});
document.getElementById("analysisStart").addEventListener("click", () => { activeAnalysisStep = 0; renderAnalysis(); });
document.getElementById("analysisPrev").addEventListener("click", () => { if (activeAnalysisStep > 0) activeAnalysisStep--; renderAnalysis(); });
document.getElementById("analysisNext").addEventListener("click", () => {
  const len = currentProfile()?.gamesHistory[activeAnalysisIndex]?.moves.length ?? 0;
  if (activeAnalysisStep < len) activeAnalysisStep++;
  renderAnalysis();
});
document.getElementById("analysisEnd").addEventListener("click", () => {
  activeAnalysisStep = currentProfile()?.gamesHistory[activeAnalysisIndex]?.moves.length ?? 0;
  renderAnalysis();
});
document.getElementById("backToPuzzles").addEventListener("click", () => {
  activePuzzle = null;
  puzzleGame = null;
  selectedPuzzleSquare = null;
  document.getElementById("puzzleChallenge").hidden = true;
  document.getElementById("puzzleLibrary").hidden = false;
});
document.getElementById("resetPuzzle").addEventListener("click", resetPuzzle);
document.getElementById("nextPuzzle").addEventListener("click", showNextPuzzle);
document.getElementById("togglePuzzleArchive").addEventListener("click", event => {
  const archive = document.getElementById("puzzleArchive");
  const expanded = archive.hidden;
  archive.hidden = !expanded;
  event.currentTarget.setAttribute("aria-expanded", String(expanded));
  event.currentTarget.classList.toggle("expanded", expanded);
});

document.querySelectorAll(".mode-option").forEach(option => {
  option.addEventListener("click", () => {
    document.querySelectorAll(".mode-option").forEach(o => o.classList.remove("active"));
    option.classList.add("active");
    activeMode = option.dataset.mode;
    stopAiTimer();
    game = null;
    selectedSquare = null;
    lastMove = null;
    renderGameBoard();
    resetMoveHistory();
    document.getElementById("opponentPicker").hidden = activeMode !== "human-human";
    setPlayers();
    gameStatus.textContent = "Mode changed. Start a new game to apply it.";
  });
});
document.getElementById("difficultySelect").addEventListener("change", () => {
  if (game && !game.isGameOver()) {
    showToast("New difficulty applies to your next game.");
    return;
  }
  setPlayers();
});
document.getElementById("newGame").addEventListener("click", () => {
  if (!currentProfile()) {
    openProfileDialog();
    return;
  }
  const opponent = profiles.find(profile => profile.id === document.getElementById("opponentSelect").value);
  if (activeMode === "human-human" && !opponent) {
    gameStatus.textContent = "Add a second player before starting a local match.";
    return;
  }
  stopAiTimer();
  activeGameDifficulty = document.getElementById("difficultySelect").value;
  game = new Chess();
  selectedSquare = null;
  lastMove = null;
  gameResultRecorded = false;
  whitePlayerId = activeMode === "ai-ai" ? null : activeProfileId;
  blackPlayerId = activeMode === "human-human" ? opponent.id : null;
  setPlayers();
  renderGameBoard();
  updateGameStatus();
  if (activeMode === "ai-ai") scheduleAiMove();
});
