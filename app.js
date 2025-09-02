const BASE_URL ="https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";
let dropdown=document.querySelectorAll(".dropDown select");
let button=document.querySelector("form button");
let fromCountry=document.querySelector(".from select");
let toCountry=document.querySelector(".to select");
const msg = document.querySelector(".msg");




for (let select of dropdown){
    for(code in countryList){
        let newOption=document.createElement("option");
        newOption.innerText= code;
        newOption.value= code;
        if (select.name === "from" && code === "USD") {
         newOption.selected = "selected";
        } else if (select.name === "to" && code === "INR") {
        newOption.selected = "selected";
    }
        select.append(newOption); 
    }

    select.addEventListener("change", (evt) =>{
        changeFlag(evt.target);
    });
}

const changeFlag = (element) =>{
    let curCode=element.value;
    let countryCode=countryList[curCode];
    let newSrc=`https://flagsapi.com/${countryCode}/flat/64.png`
    let img = element.parentElement.querySelector("img");
    img.src=newSrc;
};

const updateExchangeRate = async ()=>{
    let amount=document.querySelector(".amount input");
    let amtVal=amount.value;

    if(amtVal==="" || amtVal<1){
        amtVal=1;
        amount.value=1;

    }
    
    const URL=`${BASE_URL}/${fromCountry.value.toLowerCase()}.json`;
    let response = await fetch(URL);
    let data= await response.json();
    let rate = data[fromCountry.value.toLowerCase()][toCountry.value.toLowerCase()];
    let finalAmount = amtVal * rate;
    console.log(rate);
    msg.innerText = `${amtVal} ${fromCountry.value} = ${finalAmount} ${toCountry.value}`;
}

button.addEventListener("click", (evt)=>{
    evt.preventDefault();
    updateExchangeRate();
});



