/********* create variables *********/
// useful variables might be: the cost per day, the number of days selected, and elements on the screen that will be clicked or will need to be modified. 
// Do any of these variables need to be initialized when the page is loaded? 
// When do they need to be reset or updated?
/********* create variables *********/
// basic configuration
const FULL_DAY_RATE = 35;
const HALF_DAY_RATE = 20;


const costSpan   = document.getElementById("calculated-cost");
const dayItems   = document.querySelectorAll(".day-selector li");
const clearButton = document.getElementById("clear-button");
const halfButton  = document.getElementById("half");
const fullButton  = document.getElementById("full");


let dailyRate = FULL_DAY_RATE;
let dayCounter = 0;


if (halfButton && halfButton.classList.contains("clicked")) {
  dailyRate = HALF_DAY_RATE;
} else if (fullButton && fullButton.classList.contains("clicked")) {
  dailyRate = FULL_DAY_RATE;
} else {
  dailyRate = FULL_DAY_RATE;
}

dayCounter = 0;
for (const li of dayItems) {
  if (li.classList.contains("clicked")) {
    dayCounter += 1;
  }
}
updateTotal();


for (const li of dayItems) {
  li.addEventListener("click", () => {
    if (!li.classList.contains("clicked")) {
      li.classList.add("clicked");
      dayCounter += 1;
      updateTotal();
    }
  });
}


if (clearButton) {
  clearButton.addEventListener("click", () => {
    for (const li of dayItems) {
      li.classList.remove("clicked");
    }
    dayCounter = 0;
    updateTotal();
  });
}


if (halfButton) {
  halfButton.addEventListener("click", () => {
    dailyRate = HALF_DAY_RATE;
    halfButton.classList.add("clicked");
    if (fullButton) fullButton.classList.remove("clicked");
    updateTotal();
  });
}

if (fullButton) {
  fullButton.addEventListener("click", () => {
    dailyRate = FULL_DAY_RATE;
    fullButton.classList.add("clicked");
    if (halfButton) halfButton.classList.remove("clicked");
    updateTotal();
  });
}


function updateTotal() {
  const total = dailyRate * dayCounter;
  costSpan.textContent = total;
}
