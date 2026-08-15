let weekDays = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
let today = new Date().getDay();

document.getElementById("day-name").textContent = weekDays[today];

let catImage = document.getElementById("cat-image");

async function getDailyCat() {
    let todayDate = new Date().toDateString();
    let savedCat = JSON.parse(localStorage.getItem("dailyCat"));

    if (savedCat && savedCat.date === todayDate) {
        catImage.src = savedCat.imageUrl;
        return;
    }

    try {
        let response = await fetch("https://cataas.com/cat?json=true");
        let data = await response.json();

        localStorage.setItem("dailyCat", JSON.stringify({
            date: todayDate,
            imageUrl: data.url
        }));

        catImage.src = data.url;
    } catch (error) {
        console.error("Erro ao buscar o gato do dia:", error);
    }
}

getDailyCat();