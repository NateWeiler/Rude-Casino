// Array of rude dealer messages
const rudeMessages = [
    "Are you really going to bet that? How pathetic.",
    "I've seen better players in kindergarten.",
    "You're going to lose. Just accept it now.",
    "Why do you even bother? You're terrible at this.",
    "I'd insult you, but nature already did a better job.",
    "Is that your strategy? No wonder you're broke.",
    "I make more in tips than you have in your account.",
    "Come on, hurry up! I don't have all day.",
    "You play like my blind grandmother.",
    "That's your bet? How embarrassing.",
    "I can smell desperation from here.",
    "The house always wins, especially against losers like you.",
    "You're making this too easy for me.",
    "I'd feel bad taking your money if you weren't so annoying.",
    "Do everyone a favor and just walk away."
];

// Array of dealer images (would use real images in production)
const dealerImages = [
    "https://placeholder.com/200x300?text=Angry+Dealer+1",
    "https://placeholder.com/200x300?text=Sneering+Dealer+2",
    "https://placeholder.com/200x300?text=Smirking+Dealer+3",
    "https://placeholder.com/200x300?text=Rolling+Eyes+Dealer+4"
];

// DOM elements
const dealerMessage = document.getElementById('dealer-message');
const dealerImg = document.getElementById('dealer-img');
const insultBtn = document.getElementById('insult-btn');
const balanceDisplay = document.getElementById('balance');
const betInput = document.getElementById('bet');
const gameResults = document.getElementById('game-results');

// Initialize the game
function init() {
    // Set random dealer image
    const randomImage = dealerImages[Math.floor(Math.random() * dealerImages.length)];
    dealerImg.src = randomImage;
    
    // Set initial rude message
    updateDealerMessage();
}

// Update dealer message with a random rude comment
function updateDealerMessage() {
    const randomMessage = rudeMessages[Math.floor(Math.random() * rudeMessages.length)];
    dealerMessage.querySelector('p').textContent = randomMessage;
}

// Event listeners
insultBtn.addEventListener('click', function() {
    updateDealerMessage();
    gameResults.innerHTML = "<p>The dealer looks at you with contempt.</p>";
});

// Game buttons would have more functionality in a full implementation
document.getElementById('blackjack-btn').addEventListener('click', function() {
    const betAmount = parseInt(betInput.value);
    gameResults.innerHTML = `<p>You bet $${betAmount} on Blackjack. The dealer scoffs at your strategy.</p>`;
    updateDealerMessage();
});

document.getElementById('roulette-btn').addEventListener('click', function() {
    const betAmount = parseInt(betInput.value);
    gameResults.innerHTML = `<p>You bet $${betAmount} on Roulette. The dealer rolls their eyes at your number choice.</p>`;
    updateDealerMessage();
});

document.getElementById('slots-btn').addEventListener('click', function() {
    const betAmount = parseInt(betInput.value);
    gameResults.innerHTML = `<p>You bet $${betAmount} on Slots. The dealer mutters 'Another mindless gambler...'</p>`;
    updateDealerMessage();
});

// Initialize the game when page loads
window.addEventListener('DOMContentLoaded', init);