function setup() {
    createCanvas(800, 600);
    frameRate(15);

}

function draw() {
    background(220);
    let x = random(0, 500);
    let y = random(0, 700);

    let x1 = random(0, 700);
    let y1 = random(0, 500);

    fill(20,180,30);
    circle (x,y,100);
    
    fill(120,55,200);
    circle (x1,y1,200);
    

}
