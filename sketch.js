let mouth = 50; 

function setup() {
  createCanvas(400, 400);
}

function draw() {
  background(34, 177, 76, 100);
  
  strokeWeight (0)
  fill (12, 102, 36, 100)
  rect (0, 0, 400, 90)
  
  rect (0, 90, 100, 100)
  
  rect (300, 90, 100, 100)
  
  
  if (mouseIsPressed) {
    rect (100, 290, 200, 80) ;
  }
  else {rect (100, 290, 200, 50)}
  
  fill(0)
  rect (50, 210, 100, 50)
  
  fill(0)
  rect (250, 210, 100, 50)
}