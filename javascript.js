// console.log("Hello, World!")
// console.log("Hello, World!")

// let firstName = "John"
// let lastName = "Doe"
// console.log(firstName)
// console.log(lastName)
// let firstName = "John"
// let lastName = "Doe"
// console.log(firstName)
// console.log(lastName)

// let age = 11;
// console.log(age); // outputs 11 to the console
// let age = 11;
// console.log(age); // outputs 11 to the console

// age = 54;
// age = 54;

// console.log(age); // what will be output now?
// console.log(age); // what will be output now?

// const pi = 3.14;
// const pi = 3.14;

// console.log(pi);
// console.log(pi);

// console.log(23+97);
// console.log(23+97);

// let a = 10;
// a = 7;
// let a = 10;
// a = 7;

// let b = 7 * a;
// console.log(a);
// console.log(b)
// let b = 7 * a;
// console.log(a);
// console.log(b)

// const max = 57;
// const actual = max - 13;
// const percentage = actual/max;
// const max = 57;
// const actual = max - 13;
// const percentage = actual/max;

// console.log(percentage)
// console.log(percentage)

// // When a user inputs a number
// // Loop from 1 to the entered number
// // If the current number is divisible by 3 then print "Fizz"
// // If the current number is divisible by 5 then print "Buzz"
// // If the current number is divisible by 3 and 5 then print "FizzBuzz"
// // Otherwise print the current number
// // When a user inputs a number
// // Loop from 1 to the entered number
// // If the current number is divisible by 3 then print "Fizz"
// // If the current number is divisible by 5 then print "Buzz"
// // If the current number is divisible by 3 and 5 then print "FizzBuzz"
// // Otherwise print the current number

// let answer = parseInt(prompt("Please enter the number you would like to FizzBuzz up to: "));
// let answer = parseInt(prompt("Please enter the number you would like to FizzBuzz up to: "));

// for (let i = 1; i <= answer; i++) {
//   if (i % 3 === 0) {
//     console.log("Fizz");
// } else if (i % 5 === 0) {
//     console.log("Buzz");
//   } else {
//     console.log(i);
//   }
// }
// function favoriteAnimal(animal) {
//     return animal + " is my favorite animal!"
// }
// for (let i = 1; i <= answer; i++) {
//   if (i % 3 === 0) {
//     console.log("Fizz");
// } else if (i % 5 === 0) {
//     console.log("Buzz");
//   } else {
//     console.log(i);
//   }
// }
// function favoriteAnimal(animal) {
//     return animal + " is my favorite animal!"
// }

// const message = favoriteAnimal('Goat')
// console.log(message)
// const message = favoriteAnimal('Goat')
// console.log(message)

// function favoriteAnimal(animal) {
//     return animal + " is my favorite animal!"
// }
// function favoriteAnimal(animal) {
//     return animal + " is my favorite animal!"
// }

// console.log(favoriteAnimal('Goat'))

// const a = "Hello";
// const b = "World";

// console.log(c);

// function (helloWorld) {
//   console.log "Hello World!"
// }



// User is presented with 3 choices: rock, paper, scissors
// Computer randomly chooses between rock, paper, scissors
// Rock beats scissors
// Scissors beats paper
// Paper beats rock
// Best of 5 rounds 

function getComputerChoice() {
  let playerScore = 0;
  let computerScore = 0;

  while (true) {
    let playerChoice = prompt("Choose rock, paper or scissors, or click Cancel to quit")

    if (playerChoice === null) {
      console.log(`Game Over! Final Score -> You: ${playerScore} | Computer: ${computerScore}`);
      break;
    }

    playerChoice = playerChoice.toLowerCase().trim()
    if (playerChoice !== 'rock' && playerChoice !== 'paper' && playerChoice !== 'scissors') {
      console.log(`"${playerChoice}" is not a valid move. Please try again.`);
      continue;
    }

    const randomNum = Math.floor(Math.random() * 3);
    let computerChoice = '';

    if (randomNum === 0) {
      computerChoice = 'rock';
    } else if (randomNum === 1) {
      computerChoice = 'paper';
    } else {
      computerChoice = 'scissors';
    }

    if (playerChoice === computerChoice) {
      console.log("Result: It's a tie!");
    } else if (
      (playerChoice === 'rock' && computerChoice === 'scissors')||
        (playerChoice === 'paper' && computerChoice === 'rock')||
        (playerChoice === 'scissors' && computerChoice === 'paper')
    ) {
      playerScore++;
      console.log("Result: You win this round!");
    } else {
      computerScore++;
      console.log("Result: Computer wins this round!");
    }

    console.log(`Score -> You: ${playerScore} | Computer: ${computerScore}`);
    console.log("-----------------------------------------");
  }
}

getComputerChoice();