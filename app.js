const EnterSum = document.querySelector("#som");
const count = document.querySelector("#count");

const usd = 87.45;
const rub = 1.08;
const eur = 101.88;

EnterSum.oninput = () => {
    const value = EnterSum.value;

    if (!value) {
        count.innerHTML = "";
        return;
    }

    count.innerHTML = "";

    const divUSD = document.createElement("div");
    divUSD.classList.add("active");
    divUSD.textContent = (value / usd).toFixed(2) + " USD";
    count.appendChild(divUSD);

    const divRUB = document.createElement("div");
    divRUB.classList.add("active");
    divRUB.textContent = (value / rub).toFixed(2) + " RUB";
    count.appendChild(divRUB);

    const divEUR = document.createElement("div");
    divEUR.classList.add("active");
    divEUR.textContent = (value / eur).toFixed(2) + " EUR";
    count.appendChild(divEUR);
};
