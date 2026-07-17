let image;
let today = new Date(); /*conceito novo, o de objeto*/
let weekDays = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
let dayToday = today.getDay();

console.log(dayToday);
console.log(weekDays[dayToday]);

document.getElementById("day-name").textContent = weekDays[dayToday];

let  catImage = document.getElementById("cat-image");
catImage.src = "https://cataas.com/cat";