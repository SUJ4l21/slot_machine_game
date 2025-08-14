// 1. deposit some money
// 2.determone the number of lines
//  // 3. collect bet amount
// spin slot machine
// check if user won
// give the user their winnings
// play again
const prompt = require('prompt-sync')();


const ROWS = 3;
const COLS = 3;

const SYMBOLS_COUNT = {
  A: 2,
  B: 4,
  C: 6,
  D: 8
};
const SYMBOL_VALUES = {
  A: 5,
  B: 4,
  C: 3,
  D: 2
};



const deposit = () => {
  while (true) {
    const depositAmount = prompt('Enter a deposit amount: ');
    const numberDepositAmount = parseFloat(depositAmount);

    if (isNaN(numberDepositAmount) || numberDepositAmount <= 0) {
      console.log('Invalid deosit amount,tryagain.:');
    } else {
      return numberDepositAmount;
    }
  }
};
const getNumberOfLines = () => {
  while (true) {
    const numberOfLines = prompt('Enter the number of Lines(1-3): ');
    const numberDepositAmount = parseFloat(numberOfLines);

    if (isNaN(numberOfLines) || numberOfLines <= 0 || numberOfLines > 3) {
      console.log('Invalid number of lines,tryagain.:');
    } else {
      return numberOfLines;
    }
  }
};

const getBet = (balance, lines) => {
  while (true) {
    const bet = prompt('Enter the bet per line amount: ');
    const betAmount = parseFloat(bet);

    if (isNaN(betAmount) || betAmount <= 0 || betAmount > balance / lines) {
      console.log('Invalid bet,tryagain.:');
    } else {
      return betAmount;
    }
  }
};

const spin = () => {
  const symbols = [];
  for (const [symbol, count] of Object.entries(SYMBOLS_COUNT)) {
    for (let i = 0; i < count; i++) {
      symbols.push(symbol);
    }
  }
  const reels = [];
  for (let i = 0; i < COLS; i++) {
    reels.push([]);
    const reelsymbols = [...symbols];
    for (let j = 0; j < ROWS; j++) {
      const randomindex = Math.floor(Math.random() * reelsymbols.length);
      const selected = reelsymbols[randomindex];
      reels[i].push(selected);
      reelsymbols.splice(randomindex, 1);
    }
  }
  return reels;
};

const transpose = (reels) => {
  const rows = [];
  for (let i = 0; i < ROWS; i++) {
    rows.push([]);
    for (let j = 0; j < COLS; j++) {
      rows[i].push(reels[j][i]);
    }
  }
  return rows;
};
const printrows = (rows) => {
  for (const row of rows) {
    let rowstring = '';
    for (const [i, symbol] of row.entries()) {
      rowstring += symbol;
      if (i != row.length - 1) {
        rowstring += ' | ';
      }
    }
    console.log(rowstring);
  }
};

const getwinnings = (rows, betin, lines) => {
  let winnings = 0;
  for (let row = 0; row < lines; row++) {
    const symbols = rows[row];
    let allsame = true;

    for (const symbol of symbols) {
      if (symbol != symbols[0]) {
        allsame = false;
        break;
      }
    }

    if (allsame) {
      winnings += betin * SYMBOL_VALUES[symbols[0]];
    }
  }
  return winnings;
};

const game = () => {
  let balance = deposit();
  while (true) {
    console.log('your balanse : $' + balance);
    const lines = getNumberOfLines();
    const betin = getBet(balance, lines);
    balance -= betin * lines;
    const reels = spin();
    const rows = transpose(reels);
    printrows(rows);
    const winnings = getwinnings(rows, betin, lines);
    balance += winnings;
    console.log('you won, $' + winnings.toString());

    if (balance <= 0) {
      console.log('You ran out of money');
      break;
    }
    const playagain = prompt('do you want to play again(y/n)');
    if (playagain != 'y') break;
  }
};
game();
