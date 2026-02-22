//ex1
// let click = document.getElementById("click")

// click.addEventListener("click", function () {

//     let i = 1;

//      let interval = setInterval( function () {
//         document.getElementById("texton").innerText = i;
//         i++;
//         if ( i >5 ){
//             clearInterval(interval)
//         }
//      }, 1000);


// })


//ex2
// let click = document.getElementById("click");

// click.addEventListener("click", function () {

//     let interval = setInterval(function () {
//         document.getElementById("texton").innerText = "Hello";

//         if ( interval > 3000) {
//             clearInterval(interval)
//         }
//     }, 3000);
// })


//ex3
// let textit = document.getElementById("click");
// let get = document.getElementById("texton")

// textit.addEventListener("click", function() {
//     get.innerText = "Hello"
// })


//ex4
// let inp1 = document.getElementById("inp1");
// let textit = document.getElementById("click");
// let texton = document.getElementById("texton")
// textit.addEventListener("click", () =>{
//     texton.textContent = inp1.value;
// })


//ex5
// let figures = [1, 2, 3, 4];
// let result = figures.map((figure) => {
//     return figure * 2;
// });
// console.log(result);


//ex6
// let names = ["Anita", "Muslima", "Malika", "Mika"];
// let result = names.map((names) => {
//     return "Hi " + names;
// })
// console.log(result);

//ex7
// let figures = [1, 2, 3, 4, 5, 6, 7, 8];
// let result = figures.filter((figure) => {
//      return figure % 2 === 0
// })
// console.log(result);


//ex8
// let figures = [5, 12, 18, 25, 30];
// let result = figures.find((figure) =>{
//     return figure > 10
// })
// console.log(result);


//ex9
// let figures = [10, 12, 88, 37,  5, 90, 30, 60];
// let result = figures.sort((a,b) =>{
//     return a - b
// }) 
// console.log(result);

//ex10

// let inp = document.getElementById("inp1");
// let click = document.getElementById("click");
// let tasks = document.getElementById("texton");

// click.addEventListener("click", () => {
//     if (inp.value.trim() !== "") {
//         let li = document.createElement("li");
//         li.textContent = inp.value;
//         tasks.appendChild(li);
//         inp.value = "";
//     }
// });

//ex11
// let inp = document.getElementById("inp1");
// let click = document.getElementById("click");
// let tasks = document.getElementById("texton");

// click.addEventListener("click", () => {
//     let text = inp.value
//     if (text !== "") {
//         let li = document.createElement("li");
//         li.textContent = text;
//         tasks.appendChild(li);
//         inp.value = "";
//         li.addEventListener("click", () => {
//             li.classList.toggle("done");
//         });
//     }
// });
