 const puzzles = [
            {
                title: "O Beijo da Morte",
                description: "A Dama ataca o Rei protegida pelo Bispo.",
                // FEN-like simplified grid: b=black, w=white, k=king, q=queen, p=pawn, r=rook, b=bishop
                // Position: White King g1, Queen f7, Bishop c4. Black King h8, Pawns g7, h7.
                board: [
                    ['', '', '', '', '', '', '', 'black-k'],
                    ['', '', '', '', '', 'white-q', 'black-p', 'black-p'],
                    ['', '', '', '', '', '', '', ''],
                    ['', '', '', '', '', '', '', ''],
                    ['', '', 'white-b', '', '', '', '', ''],
                    ['', '', '', '', '', '', '', ''],
                    ['', '', '', '', '', '', '', ''],
                    ['', '', '', '', '', '', 'white-k', '']
                ],
                solution: { from: [1, 5], to: [0, 6] } // Dxf7# (Simplified as moving to f7 capture or position)
                // Adjusting: White Queen is at [1,5], needs to capture Black Pawn or move to empty space near King.
                // Re-calculating indices for 8x8 (row, col)
            },
            {
                title: "Mate do Corredor",
                description: "O Rei está preso atrás dos seus próprios peões.",
                board: [
                    ['', '', '', '', '', '', 'black-k', ''],
                    ['', '', '', '', '', 'black-p', 'black-p', 'black-p'],
                    ['', '', '', '', '', '', '', ''],
                    ['', '', '', '', '', '', '', ''],
                    ['', '', '', '', '', '', '', ''],
                    ['', '', '', '', '', '', '', ''],
                    ['', '', '', '', '', '', '', ''],
                    ['white-r', '', '', '', '', '', 'white-k', '']
                ],
                solution: { from: [7, 0], to: [0, 0] } // Ra8#
            },
            {
                title: "Mate do Pastor",
                description: "A clássica armadilha na casa f7.",
                board: [
                    ['black-r', '', 'black-b', '', 'black-k', '', '', 'black-r'],
                    ['black-p', 'black-p', 'black-p', 'black-p', '', 'black-p', 'black-p', 'black-p'],
                    ['', '', '', '', '', '', '', ''],
                    ['', '', '', '', 'black-p', '', '', 'white-q'],
                    ['', '', 'white-b', '', '', '', '', ''],
                    ['', '', '', '', '', '', '', ''],
                    ['white-p', 'white-p', 'white-p', 'white-p', '', 'white-p', 'white-p', 'white-p'],
                    ['white-r', '', '', '', 'white-k', '', '', 'white-r']
                ],
                solution: { from: [3, 7], to: [1, 5] } // Qxf7#
            }
        ];

        let currentPuzzleIndex = 0;
        let selectedSquare = null;
        let completed = false;

        const boardEl = document.getElementById('board');
        const feedbackEl = document.getElementById('feedback');
        const titleEl = document.getElementById('puzzle-title');

        function initBoard() {
            const puzzle = puzzles[currentPuzzleIndex];
            titleEl.textContent = puzzle.title;
            boardEl.innerHTML = '';
            completed = false;
            feedbackEl.classList.add('opacity-0');
            selectedSquare = null;

            for (let r = 0; r < 8; r++) {
                for (let c = 0; c < 8; c++) {
                    const square = document.createElement('div');
                    square.classList.add('square');
                    square.classList.add((r + c) % 2 === 0 ? 'light' : 'dark');
                    square.dataset.row = r;
                    square.dataset.col = c;

                    const pieceType = puzzle.board[r][c];
                    if (pieceType) {
                        const piece = document.createElement('div');
                        piece.classList.add('piece', pieceType);
                        square.appendChild(piece);
                    }

                    square.addEventListener('click', () => handleSquareClick(r, c));
                    boardEl.appendChild(square);
                }
            }
        }

        function handleSquareClick(r, c) {
            if (completed) return;

            const squareEl = document.querySelector(`[data-row="${r}"][data-col="${c}"]`);
            const puzzle = puzzles[currentPuzzleIndex];
            const piece = puzzle.board[r][c];

            // Se clicar na peça de origem (peça branca)
            if (piece && piece.startsWith('white')) {
                // Desmarcar anterior
                document.querySelectorAll('.square').forEach(s => s.classList.remove('selected'));
                selectedSquare = { r, c };
                squareEl.classList.add('selected');
                return;
            }

            // Se já tem uma peça selecionada e clica no destino
            if (selectedSquare) {
                const move = { 
                    from: [selectedSquare.r, selectedSquare.c], 
                    to: [r, c] 
                };

                if (isValidSolution(move, puzzle.solution)) {
                    executeMove(move);
                } else {
                    // Feedback de erro (shake ou apenas desselecionar)
                    squareEl.classList.add('bg-red-200');
                    setTimeout(() => squareEl.classList.remove('bg-red-200'), 300);
                    selectedSquare = null;
                    document.querySelectorAll('.square').forEach(s => s.classList.remove('selected'));
                }
            }
        }

        function isValidSolution(move, solution) {
            return move.from[0] === solution.from[0] && 
                   move.from[1] === solution.from[1] &&
                   move.to[0] === solution.to[0] && 
                   move.to[1] === solution.to[1];
        }

        function executeMove(move) {
            completed = true;
            const puzzle = puzzles[currentPuzzleIndex];
            const pieceType = puzzle.board[move.from[0]][move.from[1]];
            
            // Update Virtual Board
            puzzle.board[move.to[0]][move.to[1]] = pieceType;
            puzzle.board[move.from[0]][move.from[1]] = '';

            // Visual Update
            const fromSquare = document.querySelector(`[data-row="${move.from[0]}"][data-col="${move.from[1]}"]`);
            const toSquare = document.querySelector(`[data-row="${move.to[0]}"][data-col="${move.to[1]}"]`);
            
            const pieceEl = fromSquare.querySelector('.piece');
            toSquare.innerHTML = ''; // Capture
            toSquare.appendChild(pieceEl);
            
            document.querySelectorAll('.square').forEach(s => {
                s.classList.remove('selected');
                s.classList.remove('last-move');
            });
            
            toSquare.classList.add('last-move');
            fromSquare.classList.add('last-move');

            // Success Feedback
            feedbackEl.classList.remove('opacity-0');
            confetti({
                particleCount: 100,
                spread: 70,
                origin: { y: 0.6 }
            });
        }

        document.getElementById('next-btn').addEventListener('click', () => {
            currentPuzzleIndex = (currentPuzzleIndex + 1) % puzzles.length;
            resetCurrentPuzzleState(); // Importante: o objeto original é mutado no executeMove neste exemplo simples
            initBoard();
        });

        document.getElementById('prev-btn').addEventListener('click', () => {
            currentPuzzleIndex = (currentPuzzleIndex - 1 + puzzles.length) % puzzles.length;
            resetCurrentPuzzleState();
            initBoard();
        });

        document.getElementById('reset-btn').addEventListener('click', () => {
            resetCurrentPuzzleState();
            initBoard();
        });

        function resetCurrentPuzzleState() {
            // Repor o estado inicial dos tabuleiros para permitir repetir
            const originalBoards = [
                [
                    ['', '', '', '', '', '', '', 'black-k'],
                    ['', '', '', '', '', 'white-q', 'black-p', 'black-p'],
                    ['', '', '', '', '', '', '', ''],
                    ['', '', '', '', '', '', '', ''],
                    ['', '', 'white-b', '', '', '', '', ''],
                    ['', '', '', '', '', '', '', ''],
                    ['', '', '', '', '', '', '', ''],
                    ['', '', '', '', '', '', 'white-k', '']
                ],
                [
                    ['', '', '', '', '', '', 'black-k', ''],
                    ['', '', '', '', '', 'black-p', 'black-p', 'black-p'],
                    ['', '', '', '', '', '', '', ''],
                    ['', '', '', '', '', '', '', ''],
                    ['', '', '', '', '', '', '', ''],
                    ['', '', '', '', '', '', '', ''],
                    ['', '', '', '', '', '', '', ''],
                    ['white-r', '', '', '', '', '', 'white-k', '']
                ],
                [
                    ['black-r', '', 'black-b', '', 'black-k', '', '', 'black-r'],
                    ['black-p', 'black-p', 'black-p', 'black-p', '', 'black-p', 'black-p', 'black-p'],
                    ['', '', '', '', '', '', '', ''],
                    ['', '', '', '', 'black-p', '', '', 'white-q'],
                    ['', '', 'white-b', '', '', '', '', ''],
                    ['', '', '', '', '', '', '', ''],
                    ['white-p', 'white-p', 'white-p', 'white-p', '', 'white-p', 'white-p', 'white-p'],
                    ['white-r', '', '', '', 'white-k', '', '', 'white-r']
                ]
            ];
            puzzles[currentPuzzleIndex].board = JSON.parse(JSON.stringify(originalBoards[currentPuzzleIndex]));
        }

        // Init
        window.onload = initBoard;