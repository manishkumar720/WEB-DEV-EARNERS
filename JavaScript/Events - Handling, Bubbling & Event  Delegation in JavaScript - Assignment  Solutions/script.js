// q1
const btn = document.querySelector("#btn");
const removeBtn = document.querySelector("#remove-btn");
const btnTxt = document.querySelector("#btn-txt");

const addText = () => {
  // console.log("Button Clicked!");
  btnTxt.textContent = "Button Clicked!";
};

btn.addEventListener("click", addText);

removeBtn.addEventListener("click", (e) => {
  btnTxt.textContent = "";
  btn.removeEventListener("click", addText);
});

// q2
const changeTextBtn = document.querySelector("#change-text-btn");
const changeText = document.querySelector("#change-text");

changeTextBtn.addEventListener("click", (e) => {
  if (changeText.textContent === "Welcome to my website!") {
    changeText.textContent = "Thanks for visiting!";
    return;
  }
  changeText.textContent = "Welcome to my website!";
});

// q3

const intro = document.querySelector("#intro");
intro.addEventListener("mouseover", (e) => {
  intro.textContent = "Hello My self Manish";
  intro.style.backgroundColor = "purple";
});

intro.addEventListener("mouseleave", (e) => {
  intro.textContent = "Hii I am Manish";
  intro.style.backgroundColor = "white";
});

// q4

btn.addEventListener("click", (e) => {
  console.log(e.target.tagName);
});

// q5

function fun1(e) {
  console.log({ x: e.x, y: e.y });
}

btn.addEventListener("click", fun1);

// q6

const inpt = document.querySelector("#inpt");
inpt.addEventListener("focus", (e) => {
  //   const value = e.target.value;
  //   console.log(value);
});
inpt.addEventListener("blur", (e) => {
  //   const value = e.target.value;
  //   console.log(value);
});
inpt.addEventListener("inpt", (e) => {
  // const value = e.target.value;
  // console.log(value);
});

// q7

// removeBtn.addEventListener("click", (e) => {
//   btnTxt.textContent = "";
//   btn.removeEventListener("click", addText)
// });

// q8

// btn.addEventListener("click", addText, {once : true} );

// q9

// document.querySelector("#parent").addEventListener("click", (e) => {
// e.stopPropagation()
//     console.log("parent clicked");
// })

// document.querySelector("#parent").addEventListener("click", (e) => {
//     e.stopPropagation()
//     console.log("button clicked");
// })

// q10 is same as q9

// q11

// dont use capture
// document.querySelector("#parent").addEventListener("click", (e) => {
//     e.stopPropagation()
//     console.log("parent clicked");
// }, {capture : true})

// document.querySelector("#parent").addEventListener("click", (e) => {
//     e.stopPropagation()
//     console.log("button clicked");
// })

// q12

document.querySelector("#buttons").addEventListener("click", (e) => {
  if (e.target.id === "buttons") {
    return;
  }
  console.log(e.target.textContent);
});

// q13

document.querySelector("#list").addEventListener("click", (e) => {
  if (e.target.id === "list") {
    return;
  }
  console.log(e.target.textContent);
});
