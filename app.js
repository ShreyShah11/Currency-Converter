let baseURL="https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/";

let dropdowns=document.querySelectorAll(".dropdown select");
let btn=document.querySelector("button");

for(let selects of dropdowns)
{
    for(let code in countryList)
    {
        let newOption=document.createElement("option");
        newOption.value=code;
        newOption.textContent=code;
        if(selects.name=="from" && code=="USD") newOption.selected="selected";
        if(selects.name=="to" && code=="INR") newOption.selected="selected";
        selects.append(newOption);
    }

    selects.addEventListener("change", (evt)=>{
        // console.log(evt);
        updateFlag(evt.target);
    })
}

const updateFlag=(element)=>{
    let currCode=element.value;
    let countryCode=countryList[currCode];
    let newSrc=`https://flagsapi.com/${countryCode}/flat/64.png`;

    let img=document.querySelector(`.${element.name} img`);
    img.src=newSrc;
}

btn.addEventListener("click", async(e)=>{
    e.preventDefault();
    let amt=document.querySelector("form input");
    if(amt.value<0 || amt.value=="") amt.value=1;

    let fromCountry=document.querySelector(".from select").value.toLowerCase();
    let toCountry=document.querySelector(".to select").value.toLowerCase();
    let URL=`${baseURL}${fromCountry}.json`;

    let response=await fetch(URL);
    let data=await response.json();
    let rate=data[fromCountry][toCountry];
    let finalAmt = (amt.value * rate).toFixed(2);

    let msg = document.querySelector(".msg");
    msg.innerText = `${amt.value} ${fromCountry.toUpperCase()} = ${finalAmt} ${toCountry.toUpperCase()}`;
});