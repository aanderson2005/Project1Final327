// when game starts
let game = "start";
let play = "play";

// game score
let leftScore = 0;
let rightScore = 0;

// ball
let x;
let y;

let bounce = 8;
let bounceY = 10;
let ballSize = 25;

// left paddle
let leftPaddleX = 50;
let leftPaddleY = 450;
let leftPaddleWidth = 20;
let leftPaddleHeight = 120;

let paddleSpeed = 20;

// right paddle
let rightPaddleX = 1550;
let rightPaddleY = 450;
let rightPaddleWidth = 20;
let rightPaddleHeight = 120;


// freeze paddle timer
let leftFreeze = 0;
let rightFreeze = 0;

// power up circle
let powerUpX = 800;
let powerUpY = 450;
let powerUpSize = 30;
let powerUpType = "freeze";

function setup() {
  createCanvas(1600, 900);
  x = width / 2;
  y = height / 2;
  newPowerUp();
}

function draw() {
  background(0);

  if (game === "start") {
    fill(255);
    textAlign(CENTER);

    textSize(40);
    text("Welcome to Pong! Here are the controls",650,200);

    textSize(30);
    text("Left: W and S", 600, 300);
    text("Right: Up and Down Arrow Keys", 600, 350);

    textSize(20);
    text("Press SPACE to start!", 650, 500);
}

else if(game === "left win"){
  background(0);
  fill(255);
  textAlign(CENTER);
  textSize(50);
  text("Left Player Wins!", width/2, 300);
  textSize(30);
  text("Press SPACE to play again!", width/2, 400);
}

else if (game === "right win"){
  background(0);
  fill(255);
  textAlign(CENTER);
  textSize(50);
  text("Right Player Wins!", width/2, 300);
  textSize(30);
  text("Press SPACE to play again!", width/2, 400);
}

else if (game === "tie"){
  background(0);
  fill(255);
  textAlign(CENTER);
  textSize(50);
  text("Tie Game!", width/2, 300);
  textSize(30);
  text("Press SPACE to play again!", width/2, 400);
}

else {
  // game now starts
  background(0);
  noStroke();
  fill(255);

  // freeze timer for paddle
  if (leftFreeze > 0){
  leftFreeze = leftFreeze -1;
  }
  if (rightFreeze > 0){
    rightFreeze = rightFreeze -1;
  }
  // paddle movement freeze
  if (leftFreeze <= 0){
  if (keyIsDown(87)) {
    leftPaddleY = leftPaddleY - paddleSpeed;
  }
  if (keyIsDown(83)) {
    leftPaddleY = leftPaddleY + paddleSpeed;
  }
}
if (rightFreeze <= 0){
  if (keyIsDown(UP_ARROW)) {
    rightPaddleY = rightPaddleY - paddleSpeed;
  }
  if (keyIsDown(DOWN_ARROW)) {
    rightPaddleY = rightPaddleY + paddleSpeed;
  }
}

// scorebug
textSize(42);
textAlign(CENTER);
text(leftScore, width/ 4, 80);
text (rightScore, width *3/4, 80);

// powerup circle
if (powerUpType === "freeze"){
  fill(0,150,255);
}

else if (powerUpType === "speed"){
  fill(0,255,0);
}

circle(powerUpX, powerUpY, powerUpSize);
fill(255);

  // ball
  circle(x, y, ballSize);

  // left paddle
  rect(leftPaddleX, leftPaddleY, leftPaddleWidth, leftPaddleHeight);

  // right paddle
  rect(rightPaddleX, rightPaddleY, rightPaddleWidth, rightPaddleHeight);

  // ball movement
  x += bounce;
  y += bounceY;

  let r = ballSize/2;
  
  // top and bottom wall collision
if (y > height - r){
  bounceY = bounceY * -1;
}
if (y < r) {
  bounceY = bounceY * -1;
}

// keep paddles on the screen
if (leftPaddleY < 0) {
  leftPaddleY = 0;
}
if (leftPaddleY > height - leftPaddleHeight) {
  leftPaddleY = height - leftPaddleHeight;
}
if (rightPaddleY < 0) {
  rightPaddleY = 0;
}
if (rightPaddleY > height - rightPaddleHeight) {
  rightPaddleY = height - rightPaddleHeight;
}
  
// left paddle bounce
if (x - ballSize/2 > leftPaddleX) {
  if (x - ballSize /2 <leftPaddleX + leftPaddleWidth){
    if (y > leftPaddleY){
      if (y < leftPaddleY + leftPaddleHeight){
        bounce = bounce * -1;

        if (y< leftPaddleY +40){
          bounceY =-12;
      }
      else if (y > leftPaddleY + 80){
        bounceY = 12;
      }
       else {
        bounceY = 0;
       }
       if (bounce > 0){
        bounce = bounce +1;
       }
       else {
        bounce = bounce -1;
       }
      }
    }
  }
}

// right paddle bounce
if (x + ballSize/2 > rightPaddleX) {
  if (x + ballSize /2 <rightPaddleX + rightPaddleWidth){
    if (y > rightPaddleY){
      if (y < rightPaddleY + rightPaddleHeight){
        bounce = bounce * -1;

        if (y< rightPaddleY +40){
          bounceY =-12;
      }
      else if (y > rightPaddleY + 80){
        bounceY = 12;
      }
       else {
        bounceY = 0;
       }
       if (bounce > 0){
        bounce = bounce +2;
       }
       else {
        bounce = bounce -2;
       }
      }
    }
  }
}

// main ball hits the powerup

if (x> powerUpX - powerUpSize/2){
  if (x < powerUpX + powerUpSize/2){
    if (y > powerUpY - powerUpSize/2){
      if (y < powerUpY + powerUpSize/2){
        if (powerUpType === "freeze"){
          if (random(1) < 0.5){
            leftFreeze = 180;
          }
          else {
            rightFreeze = 180;
          }
        }
        else if (powerUpType === "speed"){
          if (random(1) < 0.5){
            bounce = bounce * 1.5;
            bounceY = bounceY * 1.5;
          }
          else {
            bounce = bounce * 0.7;
            bounceY = bounceY * 0.7;
          }
        }

        newPowerUp();
      }
    }
  }
}

// scorebug configuration
if (x < -r) {
  rightScore = rightScore +1;
  winCheck();
}
if (x > width + r) {
  leftScore = leftScore +1;
  winCheck();
}
}
}

function keyPressed() {
if (keyCode === 32) {
  if (game === "start"){
    game = "play";
  }
  else if (game === "left win"){
  leftScore = 0;
  rightScore = 0;
  reset();
  game = "start";
}
else if (game === "right win"){
  leftScore = 0;
  rightScore = 0;
  reset();
  game = "start";
}
else if (game === "tie"){
  leftScore = 0;
  rightScore = 0;
  reset();
  game = "start";
}
}
}

function winCheck() {
  if (leftScore == 20){
    if (rightScore == 20){
      game = "tie";
    }
    else if (leftScore - rightScore >= 2){
      game = "left win";
    }
    else{
      reset();
      game = "start";
    }
  }
  else if (rightScore == 20){
    if (leftScore == 20){
      game = "tie";
    }
    else if (rightScore - leftScore >= 2){
      game = "right win";
    }
    else{
      reset();
      game = "start";
    }
  }

else if (leftScore >= 6){
  if (leftScore - rightScore >= 2){
    game = "left win";
  }
  else {
    reset();
    game = "start";
  }
}

else if (rightScore >= 6){
  if (rightScore - leftScore >= 2){
    game = "right win";
  }
  else {
    reset();
    game = "start";
  }
}

else {
  reset();
  game = "start";
}
}


function reset() {
  x = width / 2;
  y = height / 2;
  
  if (random(1) < 0.5){
    bounce = 8;
  }
  else {
    bounce = -8;
  }
  bounceY= 10;
  leftFreeze = 0;
  rightFreeze = 0;
  newPowerUp();
}

function newPowerUp() {
  powerUpX = random (300,1300);
  powerUpY = random (100,800);

if (random(1) < 0.5){
  powerUpType = "freeze";
}
else {
  powerUpType = "speed";
}
}
