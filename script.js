function buildGrid(gridSize){
const totalGrid = gridSize * gridSize;

const container = document.querySelector(".container");
for(let i = 0; i < totalGrid; i++){
    const grids = document.createElement("div");
    grids.classList.add("grid");
    container.appendChild(grids);
}

const grids = document.querySelectorAll(".grid");
console.log(grids);
function changeColor(event){
    event.currentTarget.classList.add("changeColor");
    console.log("mouseenterd!")
}
grids.forEach(grid => {
    grid.addEventListener("mouseenter", changeColor);
});
}

buildGrid(16);

// const ask = document.querySelector("#ask");
// ask.addEventListener("click", () => {
//     let customValue = prompt("customize your grid! Enter your number");
//     buildGrid(customValue);
// })

