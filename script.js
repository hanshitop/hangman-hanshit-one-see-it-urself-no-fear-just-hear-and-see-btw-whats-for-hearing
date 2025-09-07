
const letterContainer = document.getElementById("letter-container");
const optionsContainer = document.getElementById("options-container");
const userInputSection = document.getElementById("user-input-section");
const newGameContainer = document.getElementById("new-game-container");
const newGameButton = document.getElementById("new-game-button");
const canvas = document.getElementById("canvas");
const resultText = document.getElementById("result-text");
const ctx = canvas.getContext("2d");
let options = {
  fruits: [
    { word: "Apple", riddle: "I'm a fruit that's often red, sometimes green, and great in pies." },
    { word: "Banana", riddle: "I'm a long, yellow fruit that monkeys love to eat." },
    { word: "Pineapple", riddle: "I'm a tropical fruit with spiky skin and sweet, juicy flesh." },
    { word: "Orange", riddle: "I'm a citrus fruit known for my vibrant color and tangy flavor." },
    { word: "Grapes", riddle: "I come in bunches and can be red, green, or purple; a favorite for snacking and making wine." },
    { word: "Strawberry", riddle: "I'm small, red, and heart-shaped, enjoyed fresh or in desserts." },
    { word: "Watermelon", riddle: "I'm large, green on the outside, and juicy red inside – perfect for summertime!" },
    { word: "Mango", riddle: "I'm a fragrant tropical fruit with sweet, golden flesh." },
    { word: "Pear", riddle: "I have a distinctive shape and come in various colors, known for my crisp texture." },
    { word: "Kiwi", riddle: "I'm a small, fuzzy fruit with green flesh and tiny black seeds, packed with vitamins." }
],

  colors: [
    { word: "Red", riddle: "I'm a color associated with love, roses, and fire." },
    { word: "Blue", riddle: "I'm a color of the sky and the ocean." },
    { word: "Green", riddle: "I'm the color of grass, leaves, and envy." },
    { word: "Yellow", riddle: "I'm a bright color often associated with the sun and happiness." },
    { word: "Purple", riddle: "I'm a royal color often associated with luxury and creativity." },
    { word: "Orange", riddle: "I'm a vibrant color that's a mix of red and yellow." },
    { word: "Pink", riddle: "I'm a delicate color often associated with femininity and sweetness." },
    { word: "Brown", riddle: "I'm a neutral color that can be found in wood, soil, and chocolate." },
    { word: "Black", riddle: "I'm the darkest color, often associated with mystery and elegance." },
    { word: "White", riddle: "I'm the color of purity, snow, and simplicity." }
],

vegetables: [
    { word: "Carrot", riddle: "I'm a long, orange vegetable often eaten raw or cooked." },
    { word: "Broccoli", riddle: "I'm a green vegetable with a tree-like appearance." },
    { word: "Spinach", riddle: "I'm a leafy green vegetable packed with nutrients." },
    { word: "Tomato", riddle: "I'm a red or yellow vegetable often used in salads and sauces." },
    { word: "Cucumber", riddle: "I'm a cool and crisp green vegetable often enjoyed in salads." },
    { word: "Eggplant", riddle: "I'm a purple vegetable used in many cuisines around the world." },
    { word: "Zucchini", riddle: "I'm a summer squash that's often green and can be used in a variety of dishes." },
    { word: "Potato", riddle: "I'm a starchy vegetable that can be baked, mashed, or fried." },
    { word: "Onion", riddle: "I'm a pungent vegetable often used as a base for many dishes." }
],
cartoons: [
  { word: "SpongeBob", riddle: "I live in a pineapple under the sea and work at the Krusty Krab." },
  { word: "Tom", riddle: "I'm a cat constantly chasing a clever little mouse." },
  { word: "Jerry", riddle: "I'm a small mouse who always outsmarts the cat." },
  { word: "Dora", riddle: "I explore with a map, a backpack, and my monkey friend Boots." },
  { word: "Scooby", riddle: "I’m a talking Great Dane who solves mysteries with my gang." },
  { word: "Shinchan", riddle: "I'm a mischievous little boy from Japan who loves acting silly." },
  { word: "Ben", riddle: "I found an alien watch that lets me transform into creatures." },
  { word: "Elsa", riddle: "I have icy powers and sing 'Let It Go'." },
  { word: "Olaf", riddle: "I'm a talking snowman who loves warm hugs." },
  { word: "Mickey", riddle: "I'm a cheerful mouse with big round ears and red shorts." },
  { word: "Doraemon", riddle: "I'm a blue robotic cat from the future with gadgets in my pocket." },
  { word: "Nobita", riddle: "I'm a lazy, clumsy boy who always depends on my robot cat friend." },
  { word: "Ash", riddle: "I'm a Pokémon trainer from Pallet Town chasing my dream to be a Master." },
  { word: "Pikachu", riddle: "I'm an electric yellow mouse who says only my name." },
  { word: "Charizard", riddle: "I'm a powerful fire-breathing Pokémon that looks like a dragon." },
  { word: "ChhotaBheem", riddle: "I'm a strong boy from Dholakpur who loves laddoos." },
  { word: "Kalia", riddle: "I try to beat Bheem but always fail, even with Dholu-Bholu." },
  { word: "Motu", riddle: "I get strength from samosas and always mess up plans with my friend." },
  { word: "Patlu", riddle: "I'm the smarter one in our duo, always trying to fix things after Motu's mess." },
  { word: "Shiva", riddle: "I'm a cool biker boy who fights villains and saves Vedas City." },
  { word: "Oggy", riddle: "I'm a blue cat always bothered by three naughty cockroaches." },
  { word: "Jack", riddle: "I'm Oggy's cousin, more aggressive, and love smashing cockroaches." },
  { word: "MrBean", riddle: "I'm a silent man in a brown suit with a teddy and bad luck." },
  { word: "Teddy", riddle: "I'm Mr. Bean's favorite stuffed toy and best friend." }
],
animatedMovies: [
  { word: "Moana", riddle: "I crossed the ocean to return the heart of Te Fiti." },
  { word: "Simba", riddle: "I just can't wait to be king in the African savannah." },
  { word: "Mufasa", riddle: "I ruled the Pride Lands before Scar betrayed me." },
  { word: "Woody", riddle: "I'm a cowboy toy who always looks out for Andy." },
  { word: "Buzz", riddle: "To infinity and beyond! I’m a space ranger toy." },
  { word: "Elsa", riddle: "I built an ice palace and sang 'Let It Go'." },
  { word: "Anna", riddle: "I’m Elsa’s sister, brave and full of love." },
  { word: "Olaf", riddle: "I’m a snowman who dreams of summer." },
  { word: "Kristoff", riddle: "I sell ice and travel with a reindeer named Sven." },
  { word: "Sven", riddle: "I'm a lovable reindeer who loves carrots." },
  { word: "Po", riddle: "I'm a panda who became the Dragon Warrior." },
  { word: "Shrek", riddle: "I'm an ogre who just wanted to live in my swamp." },
  { word: "Donkey", riddle: "I never stop talking and I'm Shrek's best friend." },
  { word: "Toothless", riddle: "I'm a dragon who bonded with Hiccup." },
  { word: "Hiccup", riddle: "I trained a dragon and united Vikings with them." },
  { word: "Miguel", riddle: "I entered the Land of the Dead to find my great-great-grandfather." },
  { word: "Remy", riddle: "I’m a rat who dreams of being a chef in Paris." },
  { word: "Nemo", riddle: "I’m a little clownfish who got lost in the ocean." },
  { word: "Dory", riddle: "I forget everything... wait, what were we doing?" },
  { word: "Baymax", riddle: "I’m a huggable healthcare robot from San Fransokyo." }
]
};

// === GAME STATE VARIABLES ===
let chosenWord = "";  // Word currently being guessed
let winCount = 0;     // Number of correctly guessed letters
let wrongCount = 0;   // Number of incorrect guesses

// === DISPLAY CATEGORY BUTTONS ===
function displayOptions() {
  optionsContainer.innerHTML = "<h3>Select a Category</h3>"; // Add title
  Object.keys(options).forEach(cat => {                      // Loop through categories
    const btn = document.createElement("button");            // Create button
    btn.textContent = cat;                                   // Button label = category name
    btn.classList.add("options");                            // Add CSS class
    btn.onclick = () => generateWord(cat);                   // On click → pick random word from category
    optionsContainer.appendChild(btn);                       // Add button to container
  });
}

// === PICK RANDOM WORD + DISPLAY RIDDLE + DASHES ===
function generateWord(category) {
  disableButtons(".options");                                // Disable category buttons after selection
  letterContainer.classList.remove("hide");                  // Show letter buttons

  // Pick random word + riddle from category
  const { word, riddle } = options[category][Math.floor(Math.random() * options[category].length)];
  chosenWord = word.toUpperCase();                           // Save chosen word (uppercase for easier checks)

  // Display riddle + underscores for each letter
  userInputSection.innerHTML = `
    <p>${riddle}</p>
    ${"_".repeat(chosenWord.length).split("").map(() => `<span class="dashes">_</span>`).join("")}
  `;
}

// === DISABLE BUTTONS HELPER ===
function disableButtons(selector) {
  document.querySelectorAll(selector).forEach(btn => btn.disabled = true); // Disable all matching buttons
}

// === CREATE A–Z LETTER BUTTONS ===
function setupLetters() {
  letterContainer.innerHTML = "";                            // Clear old letters
  for (let i = 65; i <= 90; i++) {                           // ASCII range for A–Z
    const letter = String.fromCharCode(i);                   // Convert number → letter
    const btn = document.createElement("button");            // Create button
    btn.textContent = letter;                                // Set button text
    btn.classList.add("letters");                            // Add CSS class
    btn.onclick = () => checkLetter(btn, letter);            // On click → check letter
    letterContainer.appendChild(btn);                        // Add to container
  }
}

// === HANDLE LETTER CLICK ===
function checkLetter(button, letter) {
  const chars = chosenWord.split("");                        // Convert word into array
  let correct = false;                                       // Track correct guess

  // Check each character
  chars.forEach((ch, idx) => {
    if (ch === letter) {                                     // If letter matches
      document.getElementsByClassName("dashes")[idx].textContent = ch; // Reveal letter
      winCount++;                                            // Increase win count
      correct = true;
    }
  });

  button.disabled = true;                                    // Disable clicked letter

  if (!correct) {                                            // If wrong guess
    wrongCount++;                                            // Increase wrong count
    drawMan(wrongCount);    //1                                 // Draw hangman part
    if (wrongCount === 6) endGame(false);                    // If 6 wrong → lose
  } else if (winCount === chosenWord.length) {               // If all letters guessed
    endGame(true);                                           // Win
  }
}

// === END GAME HANDLING ===
function endGame(win) {
  resultText.innerHTML = win
    ? `<h2 class='win-msg'> You Win!</h2><p>The word was <b>${chosenWord}</b></p>`
    : `<h2 class='lose-msg'> You Lose!</h2><p>The word was <b>${chosenWord}</b></p>`;
  disableButtons(".letters");                               // Disable all letter buttons
  newGameContainer.classList.remove("hide");                // Show "New Game" button
}

// === CANVAS DRAWING (HANGMAN PARTS) ===
function canvasCreator() { //4
  ctx.lineWidth = 2;                                         // Line thickness

  // Helper: draw line
  const drawLine = (x1, y1, x2, y2) => { ctx.moveTo(x1, y1); 
    ctx.lineTo(x2, y2); ctx.stroke(); };

  return {
    clear: () => ctx.clearRect(0, 0, canvas.width, canvas.height), // Clear canvas
    base: () => { ctx.beginPath(); drawLine(10,130,130,130); drawLine(10,10,10,130); 
    drawLine(10,10,70,10); drawLine(70,10,70,20); },
    head: () => { ctx.beginPath(); ctx.arc(70,30,10,0,Math.PI*2); ctx.stroke(); }, // Draw head
    body: () => drawLine(70,40,70,80),                        // Body
    leftArm: () => drawLine(70,50,50,70),                     // Left arm
    rightArm: () => drawLine(70,50,90,70),                    // Right arm
    leftLeg: () => drawLine(70,80,50,110),                    // Left leg
    rightLeg: () => drawLine(70,80,90,110),                   // Right leg
  };
}

const hangman = canvasCreator();   //3                          // Hangman object

// === DRAW HANGMAN BASED ON WRONG COUNT ===
function drawMan(step) { //2
  [hangman.head, hangman.body, hangman.leftArm, 
    hangman.rightArm, hangman.leftLeg, hangman.rightLeg][step-1]?.();
}

// === GAME INITIALIZER (RESET) ===
function initializer() {
  winCount = 0; wrongCount = 0; chosenWord = "";             // Reset state
  resultText.innerHTML = "";                                 // Clear old result
  newGameContainer.classList.add("hide");                    // Hide new game button
  userInputSection.innerHTML = "";                           // Clear riddle + blanks
  letterContainer.classList.add("hide");                     // Hide letters

  setupLetters();                                            // Setup A–Z
  displayOptions();                                          // Show category options
  hangman.clear();                                           // Clear old drawing
  hangman.base();                                            // Draw base gallows
}

// === EVENT LISTENERS ===
newGameButton.addEventListener("click", initializer);        // Reset on "New Game" click
window.onload = initializer;                                 // Auto-start when page loads
