console.log(localStorage.getItem("calculator"));
console.log(localStorage.getItem("multiply"));
let calculate = localStorage.getItem("calculator") || "";
function calculateGame(user) {
  if (user === "*" || user === "/" || user === "+" || user == "-") {
    calculate += " " + user + " ";
  } else {
    calculate += user;
  }
  console.log(calculate);
  // localStorage.setItem('calculator', calculate);
  document.querySelector(".result-container").innerHTML = calculate;
  const result= document.querySelector(".result-container");
  result.scrollLeft = result.scrollWidth;
}

function result() {
  if (calculate == "") {
    calculate = "";
  } else {
    calculate = eval(calculate);
    // localStorage.setItem('calculator', calculate);
    document.querySelector(".result-container").innerHTML = calculate;
  }
  
}

function backspace() {
  // remove last character
  calculate = calculate.slice(0, -1);
  // localStorage.setItem('calculator', calculate);
  document.querySelector(".result-container").innerHTML = calculate;
}

function remove() {
  calculate = "";
  // localStorage.setItem('calculator',calculate);
  document.querySelector(".result-container").innerHTML = "";
}


function handle(event) {
  if(event.key === 'Enter'){
    result
  }
}


