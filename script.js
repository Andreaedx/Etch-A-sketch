const gridContainer = document.querySelector(".grid-container");
const colorBtn = document.querySelector(".colorBtn");
const colorBtn1 = document.querySelector(".colorBtn1");

function random(num){
    return Math.floor(Math.random() * (num + 1));
}

colorBtn.addEventListener("click", color);
function color(){
    gridContainer.addEventListener("mouseover", (e) => {
        if(e.target.classList.contains("grid")){
            e.target.style.backgroundColor = `rgb(${random(255)} ${random(255)} ${random(255)})`;
        }
    })
}
colorBtn1.addEventListener("click", noColor);
function noColor(){
    gridContainer.addEventListener("mouseover", (e) => {
        if(e.target.classList.contains("grid")){
            e.target.style.backgroundColor = "black";
        }
    });
}
gridContainer.addEventListener("mouseover", (e) => {
    if(e.target.classList.contains("grid")){
        e.target.style.backgroundColor = "black";
    }
})

function buildGrid(size){
    const totalGridSize = size * size;
    const side = 600/size;

    gridContainer.textContent = "";

    for(let i = 0; i < totalGridSize; i++){
        const grid = document.createElement("div");
        grid.style.flexBasis = `${side}px`;
        grid.style.height = `${side}px`;
        grid.style.border = "1px solid black";
        grid.classList.add("grid");

        gridContainer.appendChild(grid);
    }
}
buildGrid(16);

const sizeBtn = document.querySelector(".sizeBtn");
sizeBtn.addEventListener("click", () => {
    const customValue = prompt("Choose the grid size, Enter number from 1 - 10");
    if(!(customValue < 1 || customValue > 100)){
        buildGrid(customValue);
    }else {
        alert("value must be within the range!");
    }
})