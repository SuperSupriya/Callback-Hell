// h1 = document.querySelector("h1");
// setTimeout(()=> {
// h1.style.color ="red";
// },1000);
// setTimeout(() => {
//     h1.style.color = "orange";
// }, 2000);

// setTimeout(() => {
//     h1.style.color = "skyblue";
// }, 3000);

// //better approach
// h1 = document.querySelector("h1");
// function changeColor(color,delay,nextColorChange) {
//     setTimeout(() => {
//         h1.style.color = color;
//         if(nextColorChange) nextColorChange();
//     }, delay);
//     }
//     changeColor("red", 1000, () => {
//         changeColor("orange", 1000, () =>{
//             changeColor("green",1000);
//         });

//     });
//     //callback nesting => callback hell
// let myPromise = new Promise((resolve, reject) => {
//   let success = true;

//   if (success) {
//     resolve("🎉 Task finished!");
//   } else {
//     reject("❌ Something went wrong");
//   }
// });

// myPromise
//   .then(result => console.log(result))   // if success
//   .catch(error => console.log(error));  // if error

  //promise chaining
//   let firstPromise = new Promise((resolve, reject) => {
//     resolve("Step 1 completed");
// });

// firstPromise
//     .then(result => {
//         console.log(result);  // Step 1 completed
//         return "Step 2 completed";
//     })
//     .then(result => {
//         console.log(result);  // Step 2 completed
//         return "Step 3 completed";
//     })
//     .then(result => {
//         console.log(result);  // Step 3 completed
//     });
// async function greet() {
//     return "Hello, Supriya!";
// }

// greet().then(message => console.log(message));
function delayTask(msg, time) {
    return new Promise(resolve => {
        setTimeout(() => resolve(msg), time);
    });
}

async function runTasks() {
    let task1 = await delayTask("Task 1 completed", 1000);
    console.log(task1);

    let task2 = await delayTask("Task 2 completed", 1000);
    console.log(task2);

    let task3 = await delayTask("Task 3 completed", 1000);
    console.log(task3);
}

runTasks();

