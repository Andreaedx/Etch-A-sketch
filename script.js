function buildGrid(size){
    const totalGridSize = size * size;

    const side = 600/size;

    const gridContainer = document.querySelector(".grid-container");

    gridContainer.textContent = "";

    for(let i = 0; i < totalGridSize; i++){
        const grid = document.createElement("div");
        grid.style.flexBasis = `${side}px`;
        grid.style.height = `${side}px`;
        grid.style.border = "1px solid black";
        grid.classList.add("grid")
        
        grid.addEventListener("mouseenter", () => {
            grid.classList.add("changeColor");
        })

        gridContainer.appendChild(grid);
    }
}
buildGrid(16);

const changeBtn = document.querySelector(".changeBtn");
changeBtn.addEventListener("click", () => {
    const customValue = prompt("Choose the grid size, Enter number from 1 - 10");
    if(!(customValue < 1 || customValue > 100)){
        buildGrid(customValue);
    }else {
        alert("value must be within the range!");
    }
})


