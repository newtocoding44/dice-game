const randomNumber1 = Math.floor(Math.random() * 6) + 1
const randomNumber2 = Math.floor(Math.random() * 6) + 1

//dice images
let diceImages = [
  "images/dice1.png",
  "images/dice2.png",
  "images/dice3.png",
  "images/dice4.png",
  "images/dice5.png",
  "images/dice6.png"
];

let playerOneDice = document.querySelector('.img1');
let playerTwoDice = document.querySelector('.img2');


playerOneDice.setAttribute("src", diceImages[randomNumber1 - 1]);
playerTwoDice.setAttribute("src", diceImages[randomNumber2 - 1]);

//You'll need to use an if statement, querySelector() and the innerHTML
//  property to change the text in the h1.
let heading = document.querySelector('h1');


if (randomNumber1 > randomNumber2) {
    heading.innerHTML = 'Player 1 wins!';
} else if (randomNumber2 > randomNumber1) {
    heading.innerHTML = 'Player 2 wins!';
} else {
    heading.innerHTML = "It's a Draw!";
}
