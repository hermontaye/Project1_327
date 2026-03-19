let x = 150;
let y = 420;
let w = 180;
let h = 60;

let circleX = 250;
let circleY = 450;
let circleDiameter = 60;

let bgColor=(255, 0, 100);

let showMessage = false;

function setup() {
  createCanvas(500, 600);
  angleMode (DEGREES);
  background(bgColor);
  textFont('Georgia');
}

function draw() {
  fill(255, 200, 220);
  textSize(20); // Set the text size to 20 pixels
  text("YOU ARE", 200, 100); // Display the text
  text("INVITED TO", 190, 130);
  textSize(35);
  text("SARITA'S 22ND", 120, 170);

  //balloon#1
  fill(255, 0, 100);
  noStroke();
  ellipse(60,300,50,100)
  fill(255, 150, 180);
  arc(60, 300, 40, 70, 90, 270);
  // knot at bottom of balloon
  fill(255, 0, 100);
  noStroke();
  triangle(50,360,70,360,60,345)
  //balloon#2
  fill(255, 0, 100);
  noStroke();
  ellipse(430,170,50,100)
  fill(255, 150, 180);
  arc(430, 170, 40, 70, 90, 270);
  // knot at bottom of balloon   
  fill(255, 0, 100);
  triangle(430,220,445,230,415,230)
  //balloon#3
  fill(255, 0, 100);
  noStroke();
  ellipse(380,580,50,100);
  fill(255, 150, 180);
  arc(380, 580, 40, 70, 90, 270);
  // knot at bottom of balloon   
  fill(255, 0, 100);
  triangle(430,220,445,230,415,230)

  // DRAW RECTANGLE BUTTON
  fill(255, 200, 220);
  rect(x, y, w, h);
  //fill("yellow");
  circle(circleX, circleY, circleDiameter);
  fill(0);
  textSize(20);
  text("RSVP HERE", 180, 455);

  fill("white");
  rect(130,330,220,60);
  rect(145,300,190,40);
  rect(165,280,150,40);


  if (showMessage) {
    fill(255, 200, 220); // background overlay (white)
    rect(0, 0, width, height);

    fill(0); // black text
    textSize(30);
    textFont("Georgia");
    textAlign(CENTER, CENTER);
    textSize(30);
    text("RSVP CONFIRMED!", width / 2, height / 2);
    textSize(20);
    text("SEE YOU SOON :)", 250, 330);
    circle(20,50,50);
    circle(40,150,50);
    circle(220,550,50);
    circle(450,50,50);
    circle(520,350,50);
    circle(20,50,50);
    circle(320,580,50);
    circle(20,50,50);
    circle(20,50,50);
    circle(110,470,50);
    circle(110,10,50);
    circle(490,10,50);
    circle(490,550,50);
    circle(0,550,50);
  }
  

}

function mousePressed() {
  let d1 = dist(mouseX, mouseY, circleX, circleY);
 
  if (d1 < circleDiameter / 2) {
    //rect (0, 0, width, height);
    showMessage = true;
  }
}
 









  //rect(buttonX, buttonY, buttonW, buttonH);
 
//}
 //function mousePressed(){
   // buttonPressed = true;

 // }

