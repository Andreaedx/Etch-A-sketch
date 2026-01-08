function buildGrid(size){
    const totalGridSize = size * size;

    const side = 600/size;

    const gridContainer = document.querySelector(".grid-container");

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


