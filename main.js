/*lay bang ID */
const Input = document.getElementById("Inputs");
const addButton = document.getElementById("add");
const List = document.getElementById("inputList");
let container = document.querySelector('.wheelContainer');
let spinButton = document.getElementById('spin');
let number = 0;
let userInput=[];
let wheel = document.querySelector(".circle-1");
let count = 0;

const color = [
    "#FF0000",
    "#0000FF",
    "#008000",
    "#FF7F00",
    "#4B0082",
    "#9400D3",
];

/*them khi an click*/

addButton.addEventListener("click", function(){
    /* khi an click*/
    let value = Input.value.trim();

    if (value == ""){
        return;
    }

    /* luu cac luu chon lai*/

    count++;

    userInput.push(value);

    /* hien thi ben list da nhap*/
    let newDivInList =  document.createElement("div");

    newDivInList.classList.add("item");

    /* hien thi tren web*/
    newDivInList.textContent = count + ": " + value;
    
   /* them mau*/
    newDivInList.style.backgroundColor = "#FFD1DC";

    /*them vao list*/
    List.appendChild(newDivInList);

    /* chi vong quay ra de co mau*/

    let sliceWheel = 360 / userInput.length;
    let gradient = "";

    for(let i = 0; i < userInput.length; i++){
        let start = i* sliceWheel;
        let end = start + sliceWheel;

        gradient += color [i % color.length] + " " + start + "deg " + (end - 1) + "deg,";
        gradient += "white " + (end - 1) + "deg " + end + "deg,";
    }

    wheel.style.background = "conic-gradient(" + gradient.slice(0, -1) + ")";

    // hien ten trong vong

    wheel.innerHTML = "";

    for(let i = 0; i < userInput.length; i++){
        let newDivInWheel = document.createElement("div");

        newDivInWheel.classList.add("wheelLabel");
        newDivInWheel.textContent = userInput[i];

        let angle = i * sliceWheel + sliceWheel /2;
        let radius = wheel.clientWidth * 0.32;

        newDivInWheel.style.transform = "translate(-50%, -50%) rotate(" + angle + "deg) translateY(-" + radius + "px) rotate(-" + angle + "deg)";
        wheel.appendChild(newDivInWheel);
    }
    /*lam moi noi dung de nguoi dung nhap tiep*/
    Input.value = "";
});

/*quay vong*/
spinButton.onclick = function(){
    container.style.transform = "rotate(" + number + "deg)";
    //xoay 360 do + 5 vong
    number += 360* 5 + Math.ceil(Math.random() *360);
}
