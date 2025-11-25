let countries = [];
const container = document.getElementById("details");
const params = new URLSearchParams(window.location.search);
const Id = Number(params.get("id"));

async function getapi() {
  try {
    let api = await fetch(
      "https://countries-api-hsak.onrender.com/api/countries"
    );
    data = await api.json();
    countries = data;
    create();
    console.log(countries);
  } catch (errors) {
    console.error("error", errors);
  }
}
getapi();

function create() {
  const countrie = countries.find((c) => c.id === Id);

  let cart = document.createElement("div");
  cart.innerHTML = `
      <h3> ${countrie.name} </h3>
      <img src="${countrie.flag}"> 
      <p> the capital : ${countrie.capital}</p>
      <p> the language  : ${countrie.language}</p>
      <p> Population: ${countrie.population}</p>
      <p> Area: ${countrie.area} </p>
      <p> Language: ${countrie.language}</p>
      <p> Currency: ${countrie.currency}</p>
      <p> Timezone: ${countrie.timezone}</p> `;
  container.appendChild(cart);
}
