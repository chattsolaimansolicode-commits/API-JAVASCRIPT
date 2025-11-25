let container = document.getElementById("afichage");
let countries = [];
let select = document.getElementById("filter");

async function getapi() {
  try {
    let api = await fetch(
      "https://countries-api-hsak.onrender.com/api/countries"
    );
    data = await api.json();
    countries = data;
    console.log(countries);
    create();
  } catch (errors) {
    console.error("error", errors);
  }
}
getapi();
function create() {
  countries.forEach((countrie) => {
    let cart = document.createElement("div");
    cart.innerHTML = `
    <h3> ${countrie.name} </h3>
    <img src="${countrie.flag}"> 
    <p> the capital : ${countrie.capital}</p>
    <p> the language  : ${countrie.language}</p>
    
    `;
    cart.addEventListener("click", () => {
      window.location.href = `country-details.html?id=${countrie.id}`;
    });
    container.appendChild(cart);
  });
}
select.addEventListener("change", () => {
  let selectesconinent = select.value;
  container.innerHTML = "";
  let filtercountries;
  if (selectesconinent === "All") {
    filtercountries = countries;
  } else {
    filtercountries = countries.filter(
      (countrie) => countrie.continent === selectesconinent
    );
  }
  filtercountries.forEach((countrie) => {
    let cart = document.createElement("div");
    cart.innerHTML = `
    <h3> ${countrie.name} </h3>
    <img src="${countrie.flag}"> 
    <p> the capital : ${countrie.capital}</p>
    <p> the language  : ${countrie.language}</p>
    
    `;
    cart.addEventListener("click", () => {
      window.location.href = `country-details.html?id=${countrie.id}`;
    });
    container.appendChild(cart);
  });
});
