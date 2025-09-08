
const content = document.querySelector('#content');
const remapButton = document.querySelector('#remap');
const clearButton = document.querySelector('#clear');

function insertBoxes(grid = 16) {
  const gridSize = grid * grid;
  const basis = (100/grid).toFixed() * 1;
  console.log('grid', grid);
  const height = (960 / (grid+2)).toFixed(2)+'px';
  console.log('height', height);

  content.style = `--grid:${basis}%;--height: ${height};`;

  for (let index = 0; index < gridSize; index++) {
    const box = document.createElement("div");
    // box.style = ``;
    box.id = `box-${index+1}`;
    content.appendChild(box);
  }

  const boxes = content.querySelectorAll('div');
  console.log('boxes', boxes.length);
  boxes.forEach((box) => {
    box.addEventListener('mouseover', drawBox);
  });
}

insertBoxes();

remapButton.addEventListener('click', remap);
clearButton.addEventListener('click', clear);

function drawBox(event) {
  event.target.classList.add('paint');
}

function remap(event){
  const newGrid = prompt('Define new grid', 16) * 1;
  if(newGrid >= 100){
    return false;
  }
  content.textContent = '';
  insertBoxes(newGrid);
}

function clear() {
  const boxes = document.querySelectorAll('.paint');
  boxes.forEach((painted) => {
    painted.classList.remove('paint');
  });
}