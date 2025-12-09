// Theme configurations
const themes = {
    original: {
        coverImage: 'original theme/IMG_0027.jpg',
        type: 'single'
    },
    pattern: {
        coverImage: 'patterned theme/IMG_0023.jpg',
        type: 'single'
    },
    nature: {
        coverImages: ['nature theme/IMG_0032 2.jpg', 'nature theme/IMG_0033 2.jpg', 'nature theme/IMG_0034 2.jpg', 'nature theme/IMG_0035 2.jpg', 'nature theme/IMG_0036 2.jpg'],
        type: 'multiple'
    },
    smiski: {
        coverImages: ['smiski theme/IMG_0037 2.jpg', 'smiski theme/IMG_0038 2.jpg', 'smiski theme/IMG_0039 2.jpg', 'smiski theme/IMG_0040 2.jpg', 'smiski theme/IMG_0042 2.jpg'],
        type: 'multiple'
    }
};

// Game State
let gameState = {
    images: [],           // Array of uploaded images
    cards: [],            // Array of card objects (with pairs)
    flippedCards: [],     // Currently flipped cards (max 2)
    moves: 0,             // Move counter
    matches: 0,           // Number of matched pairs
    timer: 0,             // Time in seconds
    timerInterval: null,  // Interval ID for timer
    isProcessing: false,  // Prevents clicking during flip animation
    wasPausedForEnd: false, // Tracks if timer was already paused when end game was clicked
    selectedTheme: 'original' // Default theme
};

// DOM Elements
const uploadScreen = document.getElementById('upload-screen');
const gameScreen = document.getElementById('game-screen');
const imageInput = document.getElementById('image-input');
const uploadArea = document.getElementById('upload-area');
const imagePreview = document.getElementById('image-preview');
const startGameBtn = document.getElementById('start-game-btn');
const gameBoard = document.getElementById('game-board');
const timerDisplay = document.getElementById('timer');
const moveCounter = document.getElementById('move-counter');
const restartBtn = document.getElementById('restart-btn');
const pauseBtn = document.getElementById('pause-btn');
const endBtn = document.getElementById('end-btn');
const winMessage = document.getElementById('win-message');
const finalTimeDisplay = document.getElementById('final-time');
const finalMovesDisplay = document.getElementById('final-moves');
const playAgainBtn = document.getElementById('play-again-btn');
const endGameConfirm = document.getElementById('end-game-confirm');
const confirmYesBtn = document.getElementById('confirm-yes-btn');
const confirmNoBtn = document.getElementById('confirm-no-btn');
const changeThemeLink = document.getElementById('change-theme-link');
const themeScreen = document.getElementById('theme-screen');
const backToHomeBtn = document.getElementById('back-to-home-btn');
const createImagesBtn = document.getElementById('create-images-btn');

// Initialize Event Listeners
imageInput.addEventListener('change', handleImageUpload);
createImagesBtn.addEventListener('click', createRandomImages);
startGameBtn.addEventListener('click', startGame);
restartBtn.addEventListener('click', returnToHome);
pauseBtn.addEventListener('click', pauseGame);
endBtn.addEventListener('click', endGame);
playAgainBtn.addEventListener('click', restartGame);
confirmYesBtn.addEventListener('click', confirmEndGame);
confirmNoBtn.addEventListener('click', cancelEndGame);
changeThemeLink.addEventListener('click', showThemeScreen);
backToHomeBtn.addEventListener('click', showHomeScreen);

// Initialize theme selection
document.addEventListener('DOMContentLoaded', function() {
    initializeThemeSelection();
});

/**
 * Generates random image patterns
 */
function createRandomImages() {
    const numImages = 8; // Generate 8 random patterns
    gameState.images = [];
    imagePreview.innerHTML = '';
    startGameBtn.disabled = true;
    
    let generatedCount = 0;
    
    for (let i = 0; i < numImages; i++) {
        const canvas = document.createElement('canvas');
        canvas.width = 400;
        canvas.height = 400;
        const ctx = canvas.getContext('2d');
        
        // Generate random colorful pattern
        const patternType = Math.floor(Math.random() * 4);
        
        // Base gradient background
        const gradient = ctx.createLinearGradient(0, 0, 400, 400);
        const color1 = `hsl(${Math.random() * 360}, 70%, 60%)`;
        const color2 = `hsl(${Math.random() * 360}, 70%, 60%)`;
        gradient.addColorStop(0, color1);
        gradient.addColorStop(1, color2);
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, 400, 400);
        
        // Add pattern based on type
        switch(patternType) {
            case 0: // Circles
                for (let j = 0; j < 20; j++) {
                    ctx.beginPath();
                    ctx.arc(
                        Math.random() * 400,
                        Math.random() * 400,
                        Math.random() * 50 + 20,
                        0,
                        Math.PI * 2
                    );
                    ctx.fillStyle = `hsla(${Math.random() * 360}, 80%, 70%, 0.6)`;
                    ctx.fill();
                }
                break;
            case 1: // Stripes
                ctx.strokeStyle = `hsl(${Math.random() * 360}, 80%, 50%)`;
                ctx.lineWidth = 10;
                for (let j = 0; j < 15; j++) {
                    ctx.beginPath();
                    ctx.moveTo(Math.random() * 400, 0);
                    ctx.lineTo(Math.random() * 400, 400);
                    ctx.stroke();
                }
                break;
            case 2: // Geometric shapes
                for (let j = 0; j < 12; j++) {
                    ctx.save();
                    ctx.translate(Math.random() * 400, Math.random() * 400);
                    ctx.rotate(Math.random() * Math.PI * 2);
                    ctx.fillStyle = `hsla(${Math.random() * 360}, 70%, 60%, 0.7)`;
                    const sides = Math.floor(Math.random() * 3) + 3; // 3-5 sides
                    ctx.beginPath();
                    for (let k = 0; k < sides; k++) {
                        const angle = (Math.PI * 2 * k) / sides;
                        const x = Math.cos(angle) * (30 + Math.random() * 40);
                        const y = Math.sin(angle) * (30 + Math.random() * 40);
                        if (k === 0) ctx.moveTo(x, y);
                        else ctx.lineTo(x, y);
                    }
                    ctx.closePath();
                    ctx.fill();
                    ctx.restore();
                }
                break;
            case 3: // Waves
                ctx.strokeStyle = `hsl(${Math.random() * 360}, 80%, 50%)`;
                ctx.lineWidth = 8;
                for (let j = 0; j < 8; j++) {
                    ctx.beginPath();
                    const y = (j + 1) * 50;
                    ctx.moveTo(0, y);
                    for (let k = 0; k < 400; k += 10) {
                        ctx.lineTo(k, y + Math.sin(k / 20 + j) * 30);
                    }
                    ctx.stroke();
                }
                break;
        }
        
        // Convert canvas to data URL
        const dataURL = canvas.toDataURL('image/png');
        
        const imageData = {
            id: i,
            src: dataURL,
            name: `pattern-${i + 1}.png`
        };
        
        gameState.images.push(imageData);
        
        // Create preview thumbnail
        const img = document.createElement('img');
        img.src = dataURL;
        img.className = 'preview-image';
        img.alt = imageData.name;
        imagePreview.appendChild(img);
        
        generatedCount++;
        
        // Enable start button when all images are generated
        if (generatedCount === numImages) {
            startGameBtn.disabled = false;
        }
    }
}

/**
 * Handles image file upload
 */
function handleImageUpload(event) {
    const files = Array.from(event.target.files);
    
    // Validate number of images (6-12)
    if (files.length < 6) {
        alert('Please upload at least 6 images.');
        imageInput.value = '';
        return;
    }
    
    if (files.length > 12) {
        alert('Please upload no more than 12 images. Only the first 12 will be used.');
    }
    
    // Limit to 12 images
    const selectedFiles = files.slice(0, 12);
    gameState.images = [];
    imagePreview.innerHTML = '';
    startGameBtn.disabled = true; // Disable until all images load
    
    // Filter only image files (including HEIC)
    const imageFiles = selectedFiles.filter(file => 
        file.type.startsWith('image/') || 
        file.name.toLowerCase().endsWith('.heic') || 
        file.name.toLowerCase().endsWith('.heif')
    );
    
    if (imageFiles.length < 6) {
        alert('Please upload at least 6 valid image files.');
        imageInput.value = '';
        return;
    }
    
    let loadedCount = 0;
    const totalImages = imageFiles.length;
    
    // Process each image file
    imageFiles.forEach((file, index) => {
        const reader = new FileReader();
        
        reader.onload = function(e) {
            const imageData = {
                id: index,
                src: e.target.result,
                name: file.name
            };
            
            gameState.images.push(imageData);
            
            // Create preview thumbnail
            const img = document.createElement('img');
            img.src = imageData.src;
            img.className = 'preview-image';
            img.alt = imageData.name;
            
            // Append image immediately (data URLs should work right away)
            imagePreview.appendChild(img);
            loadedCount++;
            
            // Add error handler in case image fails to display
            img.onerror = function() {
                console.error('Failed to display preview image:', imageData.name);
                // Replace with error placeholder
                const errorDiv = document.createElement('div');
                errorDiv.className = 'preview-image';
                errorDiv.style.background = '#ff6b6b';
                errorDiv.style.display = 'flex';
                errorDiv.style.alignItems = 'center';
                errorDiv.style.justifyContent = 'center';
                errorDiv.style.color = 'white';
                errorDiv.textContent = 'Error';
                img.parentNode.replaceChild(errorDiv, img);
            };
            
            // Enable start button when we have at least 6 images loaded
            if (loadedCount >= 6 && loadedCount === gameState.images.length) {
                startGameBtn.disabled = false;
            }
        };
        
        reader.onerror = function() {
            console.error('Failed to read file:', file.name);
            // Create error placeholder
            const errorDiv = document.createElement('div');
            errorDiv.className = 'preview-image';
            errorDiv.style.background = '#ff6b6b';
            errorDiv.style.display = 'flex';
            errorDiv.style.alignItems = 'center';
            errorDiv.style.justifyContent = 'center';
            errorDiv.style.color = 'white';
            errorDiv.textContent = 'Error';
            imagePreview.appendChild(errorDiv);
            loadedCount++;
            
            if (loadedCount >= 6 && loadedCount === gameState.images.length) {
                startGameBtn.disabled = false;
            }
        };
        
        reader.readAsDataURL(file);
    });
}

/**
 * Starts the game by creating cards and switching to game screen
 */
function startGame() {
    if (gameState.images.length < 6) {
        alert('Please upload at least 6 images.');
        return;
    }
    
    // Validate all images have valid sources
    const validImages = gameState.images.filter(img => img.src && img.src.length > 0);
    if (validImages.length < 6) {
        alert('Some images failed to load. Please upload again.');
        return;
    }
    
    // Create card pairs from images
    createCards();
    
    // Shuffle cards
    shuffleCards();
    
    // Switch to game screen
    uploadScreen.classList.add('hidden');
    gameScreen.classList.remove('hidden');
    
    // Render game board
    renderGameBoard();
    
    // Start timer
    startTimer();
    
    // Reset game state
    gameState.moves = 0;
    gameState.matches = 0;
    gameState.flippedCards = [];
    gameState.isProcessing = false;
    gameState.wasPausedForEnd = false;
    updateMoveCounter();
    
    // Reset pause button text
    pauseBtn.textContent = 'Pause Game';
    
    // Hide any confirmation popups
    endGameConfirm.classList.add('hidden');
}

/**
 * Gets cover images for cards based on selected theme
 */
function getCoverImages() {
    const theme = themes[gameState.selectedTheme];
    const totalCards = gameState.images.length * 2;
    
    if (theme.type === 'single') {
        // Use the same cover image for all cards
        return Array(totalCards).fill(theme.coverImage);
    } else {
        // For multiple images, shuffle and distribute them
        const coverImages = [...theme.coverImages];
        const shuffled = [];
        
        // Shuffle the cover images
        const shuffledCovers = [...coverImages];
        for (let i = shuffledCovers.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffledCovers[i], shuffledCovers[j]] = [shuffledCovers[j], shuffledCovers[i]];
        }
        
        // Distribute cover images across all cards
        for (let i = 0; i < totalCards; i++) {
            shuffled.push(shuffledCovers[i % shuffledCovers.length]);
        }
        
        // Shuffle the final array
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        
        return shuffled;
    }
}

/**
 * Creates card objects with pairs
 */
function createCards() {
    gameState.cards = [];
    const coverImages = getCoverImages();
    let coverIndex = 0;
    
    // Create pairs for each image
    gameState.images.forEach((image, index) => {
        // Validate image has source
        if (!image.src || image.src.length === 0) {
            console.warn('Skipping image without source:', image);
            return;
        }
        
        // First card of the pair
        gameState.cards.push({
            id: index * 2,
            imageId: image.id,
            imageSrc: image.src,
            coverImage: coverImages[coverIndex++],
            isFlipped: false,
            isMatched: false
        });
        
        // Second card of the pair (duplicate)
        gameState.cards.push({
            id: index * 2 + 1,
            imageId: image.id,
            imageSrc: image.src,
            coverImage: coverImages[coverIndex++],
            isFlipped: false,
            isMatched: false
        });
    });
}

/**
 * Shuffles the cards array using Fisher-Yates algorithm
 */
function shuffleCards() {
    for (let i = gameState.cards.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [gameState.cards[i], gameState.cards[j]] = [gameState.cards[j], gameState.cards[i]];
    }
}

/**
 * Renders the game board with all cards
 */
function renderGameBoard() {
    gameBoard.innerHTML = '';
    
    gameState.cards.forEach((card, index) => {
        const cardElement = createCardElement(card, index);
        gameBoard.appendChild(cardElement);
    });
}

/**
 * Creates a DOM element for a card
 */
function createCardElement(card, index) {
    const cardDiv = document.createElement('div');
    cardDiv.className = 'card';
    cardDiv.dataset.cardIndex = index;
    
    if (card.isMatched) {
        cardDiv.classList.add('matched');
    }
    if (card.isFlipped) {
        cardDiv.classList.add('flipped');
    }
    
    const cardInner = document.createElement('div');
    cardInner.className = 'card-inner';
    
    const cardBack = document.createElement('div');
    cardBack.className = 'card-face card-back';
    // Set cover image based on theme
    if (card.coverImage) {
        cardBack.style.backgroundImage = `url('${card.coverImage}')`;
        cardBack.style.backgroundSize = '70%';
        cardBack.style.backgroundPosition = 'center';
        cardBack.style.backgroundRepeat = 'no-repeat';
    }
    
    const cardFront = document.createElement('div');
    cardFront.className = 'card-face card-front';
    
    // Ensure image source is valid
    if (card.imageSrc && card.imageSrc.length > 0) {
        const img = document.createElement('img');
        img.src = card.imageSrc;
        img.alt = `Card ${card.id}`;
        
        // Add error handling for image loading
        img.onerror = function() {
            console.error('Failed to load card image:', card.imageSrc);
            this.style.display = 'none';
            cardFront.textContent = 'Image Error';
            cardFront.style.color = '#ff6b6b';
            cardFront.style.fontSize = '0.8em';
        };
        
        cardFront.appendChild(img);
    } else {
        console.error('Card has no image source:', card);
        cardFront.textContent = 'No Image';
        cardFront.style.color = '#ff6b6b';
        cardFront.style.fontSize = '1em';
    }
    
    cardInner.appendChild(cardBack);
    cardInner.appendChild(cardFront);
    cardDiv.appendChild(cardInner);
    
    // Add click event listener
    cardDiv.addEventListener('click', () => handleCardClick(index));
    
    return cardDiv;
}

/**
 * Handles card click event
 */
function handleCardClick(cardIndex) {
    const card = gameState.cards[cardIndex];
    
    // Don't process if:
    // - Card is already flipped or matched
    // - We're currently processing a match
    // - Two cards are already flipped
    if (card.isFlipped || card.isMatched || gameState.isProcessing || gameState.flippedCards.length >= 2) {
        return;
    }
    
    // Flip the card
    flipCard(cardIndex);
    
    // Add to flipped cards
    gameState.flippedCards.push(cardIndex);
    
    // If two cards are flipped, check for match
    if (gameState.flippedCards.length === 2) {
        gameState.moves++;
        updateMoveCounter();
        checkMatch();
    }
}

/**
 * Flips a card visually
 */
function flipCard(cardIndex) {
    const card = gameState.cards[cardIndex];
    card.isFlipped = true;
    
    const cardElement = document.querySelector(`[data-card-index="${cardIndex}"]`);
    if (cardElement) {
        cardElement.classList.add('flipped');
    }
}

/**
 * Checks if the two flipped cards match
 */
function checkMatch() {
    gameState.isProcessing = true;
    
    const [firstIndex, secondIndex] = gameState.flippedCards;
    const firstCard = gameState.cards[firstIndex];
    const secondCard = gameState.cards[secondIndex];
    
    // Check if images match
    if (firstCard.imageId === secondCard.imageId) {
        // Match found!
        firstCard.isMatched = true;
        secondCard.isMatched = true;
        
        // Mark cards as matched in DOM
        const firstElement = document.querySelector(`[data-card-index="${firstIndex}"]`);
        const secondElement = document.querySelector(`[data-card-index="${secondIndex}"]`);
        if (firstElement) firstElement.classList.add('matched');
        if (secondElement) secondElement.classList.add('matched');
        
        gameState.matches++;
        
        // Clear flipped cards
        gameState.flippedCards = [];
        gameState.isProcessing = false;
        
        // Check if game is complete
        if (gameState.matches === gameState.images.length) {
            setTimeout(() => showWinMessage(), 500);
        }
    } else {
        // No match - flip cards back after delay
        setTimeout(() => {
            flipCardBack(firstIndex);
            flipCardBack(secondIndex);
            
            gameState.flippedCards = [];
            gameState.isProcessing = false;
        }, 1000);
    }
}

/**
 * Flips a card back to face-down
 */
function flipCardBack(cardIndex) {
    const card = gameState.cards[cardIndex];
    card.isFlipped = false;
    
    const cardElement = document.querySelector(`[data-card-index="${cardIndex}"]`);
    if (cardElement) {
        cardElement.classList.remove('flipped');
    }
}

/**
 * Starts the game timer
 */
function startTimer() {
    gameState.timer = 0;
    updateTimerDisplay();
    
    gameState.timerInterval = setInterval(() => {
        gameState.timer++;
        updateTimerDisplay();
    }, 1000);
}

/**
 * Resumes the game timer from where it was paused
 */
function resumeTimer() {
    updateTimerDisplay();
    
    gameState.timerInterval = setInterval(() => {
        gameState.timer++;
        updateTimerDisplay();
    }, 1000);
}

/**
 * Stops the game timer
 */
function stopTimer() {
    if (gameState.timerInterval) {
        clearInterval(gameState.timerInterval);
        gameState.timerInterval = null;
    }
}

/**
 * Updates the timer display
 */
function updateTimerDisplay() {
    const minutes = Math.floor(gameState.timer / 60);
    const seconds = gameState.timer % 60;
    timerDisplay.textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

/**
 * Updates the move counter display
 */
function updateMoveCounter() {
    moveCounter.textContent = gameState.moves;
}

/**
 * Shows the win message
 */
function showWinMessage() {
    stopTimer();
    
    const minutes = Math.floor(gameState.timer / 60);
    const seconds = gameState.timer % 60;
    const timeString = `${minutes}:${String(seconds).padStart(2, '0')}`;
    
    finalTimeDisplay.textContent = timeString;
    finalMovesDisplay.textContent = gameState.moves;
    
    winMessage.classList.remove('hidden');
}

/**
 * Returns to the home/upload screen
 */
function returnToHome() {
    // Stop timer
    stopTimer();
    
    // Hide win message
    winMessage.classList.add('hidden');
    
    // Switch back to upload screen
    gameScreen.classList.add('hidden');
    uploadScreen.classList.remove('hidden');
}

/**
 * Pauses or resumes the game
 */
function pauseGame() {
    if (gameState.timerInterval) {
        // Game is running, pause it
        stopTimer();
        pauseBtn.textContent = 'Resume Game';
        gameState.isProcessing = true; // Prevent card clicks
    } else {
        // Game is paused, resume it
        resumeTimer();
        pauseBtn.textContent = 'Pause Game';
        gameState.isProcessing = false; // Allow card clicks
    }
}

/**
 * Shows the end game confirmation popup
 */
function endGame() {
    // Pause the timer if it's running
    if (gameState.timerInterval) {
        stopTimer();
        gameState.wasPausedForEnd = false; // Timer was running, so we paused it
    } else {
        gameState.wasPausedForEnd = true; // Timer was already paused
    }
    
    // Prevent card clicks
    gameState.isProcessing = true;
    
    // Show confirmation popup
    endGameConfirm.classList.remove('hidden');
}

/**
 * Confirms ending the game and returns to home
 */
function confirmEndGame() {
    // Hide confirmation popup
    endGameConfirm.classList.add('hidden');
    
    // Hide win message
    winMessage.classList.add('hidden');
    
    // Switch back to upload screen
    gameScreen.classList.add('hidden');
    uploadScreen.classList.remove('hidden');
    
    // Reset pause button state
    pauseBtn.textContent = 'Pause Game';
    gameState.wasPausedForEnd = false;
}

/**
 * Cancels ending the game and resumes play
 */
function cancelEndGame() {
    // Hide confirmation popup
    endGameConfirm.classList.add('hidden');
    
    // Resume the timer if it was running before
    if (!gameState.wasPausedForEnd) {
        resumeTimer();
    }
    
    // Allow card clicks
    gameState.isProcessing = false;
    
    // Reset pause button state if needed
    if (!gameState.wasPausedForEnd) {
        pauseBtn.textContent = 'Pause Game';
    }
}

/**
 * Restarts the game
 */
function restartGame() {
    // Stop timer
    stopTimer();
    
    // Reset game state
    gameState.moves = 0;
    gameState.matches = 0;
    gameState.flippedCards = [];
    gameState.isProcessing = false;
    gameState.timer = 0;
    
    // Hide win message
    winMessage.classList.add('hidden');
    
    // Shuffle cards again
    shuffleCards();
    
    // Reset all cards
    gameState.cards.forEach(card => {
        card.isFlipped = false;
        card.isMatched = false;
    });
    
    // Re-render board
    renderGameBoard();
    
    // Reset displays
    updateMoveCounter();
    updateTimerDisplay();
    
    // Start timer again
    startTimer();
}

/**
 * Initializes theme selection
 */
function initializeThemeSelection() {
    const themeOptions = document.querySelectorAll('.theme-option');
    themeOptions.forEach(option => {
        option.addEventListener('click', function() {
            const theme = this.dataset.theme;
            selectTheme(theme);
        });
    });
    
    // Set initial selected theme
    selectTheme(gameState.selectedTheme);
}

/**
 * Selects a theme
 */
function selectTheme(themeName) {
    gameState.selectedTheme = themeName;
    
    // Update UI
    const themeOptions = document.querySelectorAll('.theme-option');
    themeOptions.forEach(option => {
        if (option.dataset.theme === themeName) {
            option.classList.add('selected');
        } else {
            option.classList.remove('selected');
        }
    });
}

/**
 * Shows the theme selection screen
 */
function showThemeScreen() {
    uploadScreen.classList.add('hidden');
    themeScreen.classList.remove('hidden');
    // Update selected theme in UI
    selectTheme(gameState.selectedTheme);
}

/**
 * Shows the home/upload screen
 */
function showHomeScreen() {
    themeScreen.classList.add('hidden');
    uploadScreen.classList.remove('hidden');
}