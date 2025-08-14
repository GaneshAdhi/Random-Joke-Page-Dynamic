let jokePara = document.getElementById("jokeText");

let spinEl = document.getElementById("spinner");

let jokeBtn = document.getElementById("jokeBtn");


function response() {
    spinEl.classList.remove("d-none");
    jokePara.classList.add("d-none")

    let url = "https://apis.ccbp.in/jokes/random";
    let option = {
        method: "GET"
    }
    fetch(url, option)

        .then(function(response) {
            return response.json();
        })

        .then(function(data) {
            spinEl.classList.add("d-none");
            jokePara.classList.remove("d-none")

            jokePara.textContent = data.value;

            console.log(data.value);
        })
}


jokeBtn.addEventListener("click", response);
