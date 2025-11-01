// solution.js

// Task 1: innerText
document.getElementById("task1").innerText = "Changed using 'innerText'.";

// Task 2: innerHTML (must contain a </button>)
document.getElementById("task2").innerHTML = `<button type="submit">Submit</button>`;

// Task 3: background color to #232323 (rgb(35, 35, 35))
document.body.style.backgroundColor = "#232323";

// Task 4: give all .item elements a border
document.querySelectorAll(".item").forEach((el) => {
  el.style.border = "1px solid #555";
});

// Task 5: change href
document.getElementById("task5").href = "https://www.springboard.com/";

// Task 6: set input value
document.getElementById("task6").value = "DOM Master";

// Task 7: add class via classList
document.getElementById("task7").classList.add("new-class");

// Task 8: append a new button under #task8
const btn = document.createElement("button");
btn.textContent = "Click me";
document.getElementById("task8").appendChild(btn);

// Task 9: remove #task9
const toRemove = document.getElementById("task9");
if (toRemove) toRemove.remove();
