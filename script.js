// Game state
let gameOver = false;

// Function to generate a completely random "correct" word (for demo, use random Japanese characters and English letters)
function generateRandomWord() {
  const chars = 'あいうえおかきくけこさしすせそたちつてとなにぬねのabcdefghijklmnopqrstuvwxyz';
  let word = '';
  const length = Math.floor(Math.random() * 10) + 1; // word length 1 to 10 randomly
  for (let i = 0; i < length; i++) {
    word += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return word;
}

const correctWord = generateRandomWord();

const input = document.getElementById('word-input');
const submitBtn = document.getElementById('submit-btn');
const message = document.getElementById('message');

submitBtn.addEventListener('click', () => {
  if (gameOver) {
    message.textContent = "Game over for today. No more guesses allowed.";
    return;
  }

  const guess = input.value.trim();
  if (guess === '') {
    message.textContent = 'Please submit a word.';
    return;
  }

  // Check guess regardless of correctness, lose immediately if wrong
  if (guess === correctWord) {
    message.textContent = 'Congratulations! You guessed it right.';
  } else {
    message.textContent = `Wrong! The correct word was: ${correctWord}. No more guesses for today.`;
  }

  gameOver = true;
  input.disabled = true;
  submitBtn.disabled = true;
});