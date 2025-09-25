const URL = "https://cat-fact.herokuapp.com/facts"
const factsPara = document.querySelector("#facts");
const btn = document.querySelector("#btn");

const getFacts = async () => {
    console.log("Getting Data....")
    let response = await fetch(URL);
    console.log(response);  // JSON Format
    let data = await response.json();
    factsPara.innerText = data[0].text;
}

function getFacts() {
    fetch(URL).then((response) => {
        return response.json();
    })
    .then((data) => {
        console.log(data);
        factsPara.innerText = data[2].text;
    });
}

btn.addEventListener("click", getFacts);


















