//Initialize grid container
let gridContainer = document.getElementById('gridContainer');

//Initialize the altruist / egoist / hooligan buttons
let susceptibleButton = document.getElementById("susceptibleButton");
let infectedButton = document.getElementById("infectedButton");
let removedButton = document.getElementById("removedButton");
let wallButton = document.getElementById("wallButton");
susceptibleButton.style.setProperty("background-color","#d3d3d3");
infectedButton.style.setProperty("background-color","#FFFFFF");
removedButton.style.setProperty("background-color","#FFFFFF");
wallButton.style.setProperty("background-color","#FFFFFF");

//Global variable for determining which agent to update a cell with (draw mode)
let updateID = "S";

let timerLength = 10;

let sisMode = false;
let loopWalls = true;



//Event listeners for when the agent buttons are clicked
susceptibleButton.addEventListener("click", () => {
    selectSusceptibles();
});
infectedButton.addEventListener("click", () => {
    selectInfecteds();
});
removedButton.addEventListener("click", () => {
    selectRemoveds();
});
wallButton.addEventListener("click", () => {
    selectWalls();
});

//Self-explanatory I feel. Mostly style stuff
function selectSusceptibles() {
    console.log("Susceptible mode engaged");
    updateID = "S";
    susceptibleButton.style.setProperty("background-color","#d3d3d3");
    infectedButton.style.setProperty("background-color","#FFFFFF");
    removedButton.style.setProperty("background-color","#FFFFFF");
    wallButton.style.setProperty("background-color", "#FFFFFF");
}
function selectInfecteds() {
    console.log("Infected mode engaged");
    updateID = "I";
    susceptibleButton.style.setProperty("background-color","#FFFFFF");
    infectedButton.style.setProperty("background-color","#d3d3d3");
    removedButton.style.setProperty("background-color","#FFFFFF");
    wallButton.style.setProperty("background-color", "#FFFFFF");
}
function selectRemoveds() {
    console.log("Removed mode engaged");
    updateID = "R";
    susceptibleButton.style.setProperty("background-color","#FFFFFF");
    infectedButton.style.setProperty("background-color","#FFFFFF");
    removedButton.style.setProperty("background-color","#d3d3d3");
    wallButton.style.setProperty("background-color", "#FFFFFF");
}
function selectWalls() {
    console.log("Wall mode engaged");
    updateID = "W";
    susceptibleButton.style.setProperty("background-color","#FFFFFF");
    infectedButton.style.setProperty("background-color","#FFFFFF");
    removedButton.style.setProperty("background-color","#FFFFFF");
    wallButton.style.setProperty("background-color", "#d3d3d3");
}

//Keyboard support
let body = document.querySelector("body");
body.addEventListener("keydown", (e) => {
    if (e.key === "s") selectSusceptibles();
    if (e.key === "i") selectInfecteds();
    if (e.key === "r") selectRemoveds();
    if (e.key === "w") selectWalls();
    if (e.code === "Space") { //Runs the program on space
        if (!running) {
            running = true;
            runButton.innerHTML = "<p><strong>Stop</strong></p>";
        } else {
            running = false;
            runButton.innerHTML = "<p><strong>Run</strong></p>";
        }
        clearInterval(intervalId);
        intervalId = null;
        updateInterval(5);
    }
    if (e.code === "Enter") {
        advanceGameState();
        updateCells();
    }
});

//setup for dealing with slider changes in updateArray()
let startRowSlider = 10;
let startColSlider = 10;
let endRowSlider = 10;
let endColSlider = 10;

//Initialize the row slider
//var rowSliderValue is the text object that says what the value of the row slider is
//var rowSlider is the document object of the slider
let rowSliderValue = document.querySelector("#rowValue");
let rowSlider = document.querySelector("#rowSlider");
rowSlider.value = 10;
rowSliderValue.textContent = rowSlider.value;

//Initialize the col slider
//var colSliderValue is the text object that says what the value of the col slider is
//var colSlider is the document object of the slider
let colSliderValue = document.querySelector("#colValue");
let colSlider = document.querySelector("#colSlider");
colSlider.value = 10;
colSliderValue.textContent = colSlider.value;

//Event listener for updating the row slider
rowSlider.addEventListener("input", (event) => {
    rowSliderValue.textContent = event.target.value;
    updateArray();
    updateGridSize();
});

//Event listener for updating the column slider
colSlider.addEventListener("input", (event) => {
    colSliderValue.textContent = event.target.value;
    updateArray();
    updateGridSize();
});

//Event listener for updating the timer slider
let timerSlider = document.querySelector("#timerSlider");
let timerSliderValue = document.querySelector("#timerValue");
timerSliderValue.textContent = timerSlider.value.toString();
timerSlider.addEventListener("input", (event) => {
    timerSliderValue.textContent = event.target.value;
    timerLength = event.target.value;
});

//Event listener for updating the death slider
let deathChance = 1/4;
let deathSlider = document.querySelector("#deathSlider");
let deathSliderValue = document.querySelector("#deathValue");
deathSliderValue.textContent = deathSlider.value.toString();
deathSlider.addEventListener("input", (event) => {
    deathSliderValue.textContent = event.target.value;
    deathChance = event.target.value / 100;
});

//Event listener for updating the revive slider
let reviveChance = 1/4;
let reviveSlider = document.querySelector("#reviveSlider");
let reviveSliderValue = document.querySelector("#reviveValue");
reviveSliderValue.textContent = reviveSlider.value.toString();
reviveSlider.addEventListener("input", (event) => {
    reviveSliderValue.textContent = event.target.value;
    reviveChance = event.target.value / 100;
});

//Event listener for updating the threshold slider
let threshold = 1/4;
let thresholdSlider = document.querySelector("#thresholdSlider");
let thresholdSliderValue = document.querySelector("#thresholdValue");
thresholdSliderValue.textContent = thresholdSlider.value.toString();
thresholdSlider.addEventListener("input", (event) => {
    thresholdSliderValue.textContent = event.target.value;
    threshold = event.target.value / 8;
});

//Slider for adjusting simulation speed
let intervalId = null;
let speedSliderValue = document.querySelector("#speedValue");
let speedSlider = document.querySelector("#speedSlider");
speedSliderValue.textContent = speedSlider.value;
speedSlider.addEventListener("input", (event) => {
    speedSliderValue.textContent = event.target.value;
    let speedValue = parseInt(event.target.value, 10); //weirdly the only casting method I could get this to work
    clearInterval(intervalId);
    intervalId = null;
    updateInterval(speedValue);
});

//Sliders for generating a random grid
let infectedSliderValue = document.querySelector("#infectedValue");
let infectedSlider = document.querySelector("#infectedSlider");
infectedSliderValue.textContent = infectedSlider.value.toString();

//Event listener for updating the sliders
infectedSlider.addEventListener("input", () => {
    infectedSliderValue.textContent = infectedSlider.value.toString();
});

//Button to generate a random grid given the slider values
let generateButton = document.getElementById("generateButton");
generateButton.style.setProperty("background-color","#FFFFFF");
generateButton.addEventListener("click", () => {
    randomizeGameArray(infectedSlider.value);
    updateCells();
});

//Event listener for when the mouse is down or not (click and drag functionality)
let mouseDown = false;
gridContainer.addEventListener("mousedown", (e) => {
    e.preventDefault(); //prevents browser from thinking we're dragging the cell around
    mouseDown = true;
});
gridContainer.addEventListener("mouseup", (e) => {
    e.preventDefault(); //prevents browser from thinking we're dragging the cell around
    mouseDown = false;
});

//Reset button declaration and functionality
//Sets things back to the initial state on load
let resetButton = document.getElementById("resetButton");
resetButton.addEventListener("click", () => {
    gameArray = [
        ["","","","","","","","","",""],
        ["","","","","","","","","",""],
        ["","","","","","","","","",""],
        ["","","","","","","","","",""],
        ["","","","","","","","","",""],
        ["","","","","","","","","",""],
        ["","","","","","","","","",""],
        ["","","","","","","","","",""],
        ["","","","","","","","","",""],
        ["","","","","","","","","",""]
    ];

    rowSlider.value = 10;
    rowSliderValue.textContent = "10";
    colSlider.value = 10;
    colSliderValue.textContent = "10";
    startRowSlider = 10;
    startColSlider = 10;endRowSlider = 10;
    endColSlider = 10;
    resetTimer();
    updateGridSize();
});

function resetTimer() {
    for (let i = 0; i < rowSlider.value * colSlider.value; i++){
        document.getElementById(i.toString()).dataset.infectedTimer = timerLength.toString();
    }
}

//Sis button functionality
let sisButton = document.getElementById("sisButton");
sisButton.style.setProperty("background-color","#FFFFFF");
sisButton.addEventListener("click", () => {
    if (sisMode){
        sisMode = false;
        sisButton.style.setProperty("background-color","#FFFFFF");
        return;
    }
    if (!sisMode){
        sisMode = true;
        sisButton.style.setProperty("background-color","#c3c3c3");
    }
});

//loop button functionality
let loopButton = document.getElementById("loopButton");
loopButton.style.setProperty("background-color","#c3c3c3");
loopButton.addEventListener("click", () => {
    if (loopWalls){
        loopWalls = false;
        loopButton.style.setProperty("background-color","#FFFFFF");
        return;
    }
    if (!loopWalls){
        loopWalls = true;
        loopButton.style.setProperty("background-color","#c3c3c3");
    }
});

//Advance button initialization (used to advance the game by one timestep)
let advanceButton = document.getElementById("advanceButton");
advanceButton.addEventListener("click", () => {
    advanceGameState();
})

//Run button, used to run and pause the simulation
let running = false;
let runButton = document.getElementById("runButton");
runButton.addEventListener("click", () => {
    if (!running) {
        running = true;
        runButton.innerHTML = "<p><strong>Stop</strong></p>";
    } else {
        running = false;
        runButton.innerHTML = "<p><strong>Run</strong></p>";
    }
    updateInterval(Number(speedSlider.value));
});

//Now we get into the actual code for the simulation


//Used for storing the state of the game board
let gameArray = [
    ["","","","","","","","","",""],
    ["","","","","","","","","",""],
    ["","","","","","","","","",""],
    ["","","","","","","","","",""],
    ["","","","","","","","","",""],
    ["","","","","","","","","",""],
    ["","","","","","","","","",""],
    ["","","","","","","","","",""],
    ["","","","","","","","","",""],
    ["","","","","","","","","",""],
];

//This function updates the size of the grid every time it is called
function updateGridSize(){
    gridContainer.innerHTML = ''; //reset the grid
    let gridTemplateRowsString = "repeat(" + rowSlider.value + ", 1fr)";
    let gridTemplateColsString = "repeat(" + colSlider.value + ", 30px)";
    gridContainer.style.setProperty("grid-template-rows", gridTemplateRowsString); //set row amount
    gridContainer.style.setProperty("grid-template-columns",gridTemplateColsString); //set column amount

    for (let i = 0; i < rowSlider.value*colSlider.value; i++) { //Generate all the cells within the grid, and make them interactive
        const cell = document.createElement("div");
        cell.classList.add('cell');
        cell.id = i.toString();
        cell.dataset.infectedTimer = timerLength.toString();
        // Anything interactive goes here:
        cell.addEventListener("mouseover", (e) => { //For dragging functionality
            e.preventDefault(); //prevents browser from thinking we're dragging the cell around
            if (mouseDown){
                cellClick(cell);
            }
        });
        cell.addEventListener("mousedown", (e) => { //For clicking functionality
            e.preventDefault(); //prevents browser from thinking we're dragging the cell around
            cellClick(cell);
        })

        gridContainer.appendChild(cell);
    }
    updateCells();
}

//according to the variable updateID, update the cell that's being clicked on
function cellClick(cell) {
    let cellRow = Math.floor(cell.id / colSlider.value);
    let cellCol = cell.id % colSlider.value;
    updateCell(cell, updateID);
    if (updateID === "S") gameArray[cellRow][cellCol] = "S";
    if (updateID === "I") {
        gameArray[cellRow][cellCol] = "I";
        cell.dataset.infectedTimer = timerLength.toString();
    }
    if (updateID === "R") {
        gameArray[cellRow][cellCol] = "R";
        cell.dataset.infectedTimer = timerLength.toString();
    }
    if (updateID === "W") gameArray[cellRow][cellCol] = "W";
}
//Given a cell and a parameter (akin to updateID), update that cell according to the parameter.
function updateCell(cell, param){
    if (param === "S") {
        cell.classList.add("susceptibleCell");
        cell.classList.remove("infectedCell");
        cell.classList.remove("removedCell");
        cell.classList.remove("wallCell");
        cell.innerHTML = "<span><strong>S</strong></span>";
    }
    if (param === "I") {
        cell.classList.add("infectedCell");
        cell.classList.remove("susceptibleCell");
        cell.classList.remove("removedCell");
        cell.classList.remove("wallCell");
        cell.innerHTML = "<span><strong>I</strong></span>";
    }
    if (param === "R") {
        cell.classList.add("removedCell");
        cell.classList.remove("susceptibleCell");
        cell.classList.remove("infectedCell");
        cell.classList.remove("wallCell");
        cell.innerHTML = "<span><strong>R</strong></span>";
    }
    if (param === "W") {
        cell.classList.add("wallCell");
        cell.classList.remove("susceptibleCell");
        cell.classList.remove("infectedCell");
        cell.classList.remove("removedCell");
        cell.innerHTML = "<span><strong>W</strong></span>";
    }
    else if (param === "") {
        cell.classList.remove("susceptibleCell");
        cell.classList.remove("infectedCell");
        cell.classList.remove("removedCell");
        cell.innerHTML = "";
    }
}

//Update all of the cells on screen with the data from gameArray;
function updateCells() {
    for (let i = 0; i < rowSlider.value; i++) {
        for (let j = 0; j < colSlider.value; j++) {
            let Str = getCellID(i,j).toString();
            let cell = document.getElementById(Str);
            updateCell(cell, getAgent(i,j));
        }
    }
}

function getCellID(i,j) {
    return Number(colSlider.value) * i + j;
}

function updateArray(){
    //old slider vs new slider
    //set start to 10 bc this is the initial size of the grid
    //set end to the number the slider is placed on
    //subtract the end from start to see if the amount went up or down
    endRowSlider = rowSlider.value;
    endColSlider = colSlider.value;

    let newRow=endRowSlider - startRowSlider;
    let newCol=endColSlider - startColSlider;

    //if it is pos remove a row/array
    if(newRow<0){
        for(let i=0; i<Math.abs(newRow);i++){
            gameArray.pop();
        }
        //if new row val is greater add a row
    }else if(newRow>0){
        for(let i=0; i<newRow;i++){
            let subGameArray = new Array("");
            for (let j = 1; j<colSlider.value;j++){
                subGameArray.push("");
            }
            gameArray.push(subGameArray);
        }
    }
    //if new col value is pos remove a sting from all arrays
    if(newCol<0){
        for(let i=0; i<Math.abs(newCol);i++){
            gameArray.forEach(subArray => {
                subArray.pop();
            });
        }

        //if new col is neg add empty string to all arrays
    }else if(newCol>0){
        for(let i=0; i<newCol;i++){
            gameArray.forEach(subArray => {
                subArray.push("");
            });
        }
    }
    startRowSlider = endRowSlider;
    startColSlider = endColSlider;

}

function getAgent(i,j){
    return gameArray[i][j];
}

//Given the score array, update the gameArray using imitation dynamics
function updateGameArray() {
    //Here is just to create a snapshot of the gameArray array. This was the only way I could manage to do it
    let tempGameArray = [];

    for (let i = 0; i < rowSlider.value; i++) {
        let subArray = [];
        for (let i = 0; i < colSlider.value; i++) {
            subArray.push("");
        }
        tempGameArray.push(subArray);
    }

    for (let i = 0; i < rowSlider.value; i++) {
        for (let j = 0; j < colSlider.value; j++) {
            tempGameArray[i][j] = gameArray[i][j];
        }
    }

    //Imitation dynamics
    for (let i = 0; i < rowSlider.value; i++) {
        for (let j = 0; j < colSlider.value; j++) {
            tempGameArray[i][j] = updateDisease(i,j);
        }
    }
    //Copying the result onto the gameArray
    for (let i = 0; i < rowSlider.value; i++) {
        for (let j = 0; j < colSlider.value; j++) {
            gameArray[i][j] = tempGameArray[i][j];
        }
    }
}

function countInfectedNeighbors(i,j) {
    let rowMod = Number(rowSlider.value);
    let colMod = Number(colSlider.value);
    let infectedCount = 0;
    for (let d = -1; d <= 1; d++){
        for (let e = -1; e <= 1; e++){
            if (loopWalls){
                if (!(e === 0 && d ===0)){
                    let iMod = (i + d) % rowMod;
                    let jMod = (j + e) % colMod;
                    if (iMod < 0){
                        iMod += rowMod;
                    }
                    if (jMod < 0){
                        jMod += colMod;
                    }
                    if (getAgent(iMod,jMod) === "I"){
                        infectedCount++;
                    }
                }
            }
            else {
                if (!(e === 0 && d ===0)) {
                    let iTemp = i + d;
                    let jTemp = j + e;

                    if (iTemp < 0 || (iTemp > rowMod - 1) || (jTemp < 0) || (jTemp > colMod - 1)) {
                        continue;
                    }

                    if (getAgent(iTemp,jTemp) === "I"){
                        infectedCount++;
                    }
                }
            }
        }
    }
    return infectedCount;
}


//lots of modulus stuff to just allow for screen wrapping
//Given a cell position, return the immediate neighbor with the highest score
function updateDisease(i, j) {
    let cell = document.getElementById(getCellID(i,j).toString());
    let mainAgent = getAgent(i, j);

    let timerObject = cell.dataset.infectedTimer;
    let timer = Number(timerObject);

    if (mainAgent === "R") {
        console.log(timer);
        if (sisMode){
            if (timer === 0){
                let randomValue = Math.random();
                if (randomValue < reviveChance){
                    cell.dataset.infectedTimer = timerLength.toString();
                    return "S";
                }
            }
            else {
                console.log((timer - 1).toString())
                cell.dataset.infectedTimer = (timer - 1).toString();
            }
        }
        return "R";
    }
    if (mainAgent === "S") {
        console.log("threshold: " + threshold);
        if (countInfectedNeighbors(i, j) / 8 >= threshold) {
            console.log("threshold reached");
            return "I";
        }
        else {
            return mainAgent;
        }
    }
    //Infected code. change later
    if (mainAgent === "I") {
        console.log(timer);
        if (timer === 0){
            let randomValue = Math.random();
            if (randomValue < deathChance){
                cell.dataset.infectedTimer = timerLength.toString();
                return "R";
            }
        }
        else {
            console.log((timer - 1).toString())
            cell.dataset.infectedTimer = (timer - 1).toString();
        }
        return "I";
    }

    if (mainAgent === "") {
        return "S";
    }
}


//Advances the game state by one timestep
function advanceGameState(){
    updateGameArray();
    updateCells();
}

//Function for advancing the game state on a loop
function updateInterval(speed) {
    console.log("activated");
    if (running) {
        //Only start if an interval isn't already running
        if (intervalId == null) {
            intervalId = setInterval(advanceGameState, (1000/speed));
        }
    } else {
        clearInterval(intervalId);
        intervalId = null;
    }
}

//Function for randomizing the gameArray given an altruistWeight, egoistWeight, and the hooliganWeight can be inferred
function randomizeGameArray(iWeight) {
    resetTimer();
    for (let i = 0; i < rowSlider.value; i++) {
        for (let j = 0; j < colSlider.value; j++) {
            let randomValue = Math.floor(Math.random()*100);
            if (randomValue < iWeight) {
                gameArray[i][j]="I";
            }
            else {
                gameArray[i][j] = "S";
            }
        }
    }
}

updateGridSize(); //initial rendering on load