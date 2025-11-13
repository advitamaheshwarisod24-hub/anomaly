let circleX, circleY;
let playerSpeed = 3;
let squareX, squareY;
let squareSpeedX = 0;
let squareSpeedY = 0;
let squareDirection = 1;
let triangleX, triangleY;
let level = 1;
const maxLevels = 10;

let showCongrats = false;
let showOops = false;
let showGameWon = false;
let replayButton, nextButton, loseReplayButton;

let levelSelectButtons = [];

function setup() {
  createCanvas(windowWidth, windowHeight);

  replayButton = createButton('Replay Level');
  replayButton.mousePressed(replayLevel);
  replayButton.hide();

  nextButton = createButton('Next Level');
  nextButton.mousePressed(nextLevel);
  nextButton.hide();

  loseReplayButton = createButton('Replay');
  loseReplayButton.mousePressed(replayAfterLoss);
  loseReplayButton.hide();

  createLevelSelectButtons();

  repositionButtons();

  resetPositions();

  textAlign(CENTER, CENTER);
  textSize(32);
}

function createLevelSelectButtons() {
  for (let i = 1; i <= 10; i++) {
    let levelNum = i;
    let btn = createButton(levelNum);
    
    btn.mousePressed(() => jumpToLevel(levelNum));
    btn.hide();
    levelSelectButtons.push(btn);
  }
}

function repositionButtons() {
  replayButton.position(width / 2 - 100, height / 2 + 40);
  nextButton.position(width / 2 + 20, height / 2 + 40);
  loseReplayButton.position(width / 2 - 40, height / 2 + 40);

  for (let i = 0; i < levelSelectButtons.length; i++) {
    let levelNum = i + 1;
    let btn = levelSelectButtons[i];
    
    let x = width / 2 - 120 + ((levelNum - 1) % 5) * 60;
    let y = height / 2 + 40 + floor((levelNum - 1) / 5) * 50;
    btn.position(x, y);
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  repositionButtons();
  loop(); 
}


function jumpToLevel(levelNum) {
  level = levelNum;
  showGameWon = false;
  
  levelSelectButtons.forEach(btn => btn.hide());
  
  resetPositions();
  loop();
}


function draw() {
  background(0); 

  fill(255);
  textSize(20);
  textAlign(LEFT, TOP);
  text('Level: ' + level, 20, 20);

  if (showCongrats) {
    textAlign(CENTER, CENTER);
    textSize(32);
    text('Congratulations!', width / 2, height / 2);
    replayButton.show();
    nextButton.show();
    loseReplayButton.hide();
    levelSelectButtons.forEach(btn => btn.hide());
    noLoop();
  } else if (showOops) {
    textAlign(CENTER, CENTER);
    textSize(32);
    text('Oops!', width / 2, height / 2);
    loseReplayButton.show();
    replayButton.hide();
    nextButton.hide();
    levelSelectButtons.forEach(btn => btn.hide());
    noLoop();
  } else if (showGameWon) {
    textAlign(CENTER, CENTER);
    textSize(32);
    text('You Beat The Game!', width / 2, height / 2 - 20);
    
    loseReplayButton.hide();
    replayButton.hide();
    nextButton.hide();
    levelSelectButtons.forEach(btn => btn.show());
    noLoop();
  } else {
    replayButton.hide();
    nextButton.hide();
    loseReplayButton.hide();
    levelSelectButtons.forEach(btn => btn.hide()); 

    fill(255, 0, 0);
    noStroke();
    triangle(circleX, circleY - 15, circleX + 30, circleY, circleX, circleY + 15);

    fill(255);
    stroke(0);
    rect(squareX - 15, squareY - 15, 30, 30);

    fill(0, 255, 0);
    noStroke();
    ellipse(triangleX, triangleY, 30, 30);

    moveSquare();
    movePlayer();

    if (
      circleX + 30 > squareX - 15 && circleX < squareX + 15 &&
      circleY + 15 > squareY - 15 && circleY - 15 < squareY + 15
    ) {
      showLossScreen();
    }

    let hit = dist(circleX + 15, circleY, triangleX, triangleY);
    if (hit < (15 + 15)) {
      showLevelComplete();
    }
  }
}

function movePlayer() {
  if (keyIsDown(LEFT_ARROW)) {
    circleX -= playerSpeed;
  }
  if (keyIsDown(RIGHT_ARROW)) {
    circleX += playerSpeed;
  }
  if (keyIsDown(UP_ARROW)) {
    circleY -= playerSpeed;
  }
  if (keyIsDown(DOWN_ARROW)) {
    circleY += playerSpeed;
  }
  
  circleX = constrain(circleX, 0, width - 30);
  circleY = constrain(circleY, 15, height - 15);
}


function moveSquare() {
  switch (level) {
    case 1:
      if (squareY < circleY - 2) squareY += squareSpeedY;
      else if (squareY > circleY + 2) squareY -= squareSpeedY;
      break;
      
    case 2:
      squareX += squareSpeedX * squareDirection;
      if (squareX > width * 0.85 || squareX < width * 0.65) {
        squareDirection *= -1;
      }
      if (squareY < circleY - 2) squareY += squareSpeedY;
      else if (squareY > circleY + 2) squareY -= squareSpeedY;
      break;

    case 3:
      let chaseSpeed;
      if (frameCount % 90 < 20) {
        chaseSpeed = 3.5;
      } else {
        chaseSpeed = 1.5;
      }
      let dx = circleX - squareX;
      let dy = circleY - squareY;
      let angle = atan2(dy, dx);
      squareX += cos(angle) * chaseSpeed;
      squareY += sin(angle) * chaseSpeed;
      break;
      
    case 4:
      if (frameCount % 10 === 0) {
        squareSpeedX = random(-5, 5);
        squareSpeedY = random(-5, 5);
      }
      squareX += squareSpeedX;
      squareY += squareSpeedY;
      squareX = constrain(squareX, 15, width - 15);
      squareY = constrain(squareY, 15, height - 15);
      break;
      
    case 5:
      let cycleFrame = frameCount % 300; 

      if (cycleFrame < 180) {
        squareX += squareSpeedX * squareDirection;
        if (squareX > width - 150 || squareX < 150) {
          squareDirection *= -1;
        }
        if (squareY > height / 2) squareY -= 2;
        if (squareY < height / 2) squareY += 2;
      
      } else {
        let chaseSpeed = 4.0;
        let dx = circleX - squareX;
        let dy = circleY - squareY;
        let angle = atan2(dy, dx);
        squareX += cos(angle) * chaseSpeed;
        squareY += sin(angle) * chaseSpeed;
      }
      break;
      
    case 6:
      squareX += squareSpeedX * squareDirection;
      if (squareX > width - 15 || squareX < 15) {
        squareDirection *= -1;
      }
      squareY = height / 2 + sin(frameCount * 0.05) * (height / 2.5);
      break;
      
    case 7:
      triangleY += squareSpeedY * squareDirection;
      if (triangleY > height - 15 || triangleY < 15) {
        squareDirection *= -1;
      }
      let stalkSpeed = 1.5;
      let dx_stalk = circleX - squareX;
      let dy_stalk = circleY - squareY;
      let angle_stalk = atan2(dy_stalk, dx_stalk);
      squareX += cos(angle_stalk) * stalkSpeed;
      squareY += sin(angle_stalk) * stalkSpeed;
      break;
      
    case 8:
      if (frameCount % 90 < 20) {
        let chaseSpeed = 4.0;
        let dx = circleX - squareX;
        let dy = circleY - squareY;
        let angle = atan2(dy, dx);
        squareX += cos(angle) * chaseSpeed;
        squareY += sin(angle) * chaseSpeed;
      } else {
        if (frameCount % 10 === 0) {
          squareSpeedX = random(-5, 5);
          squareSpeedY = random(-5, 5);
        }
        squareX += squareSpeedX;
        squareY += squareSpeedY;
        squareX = constrain(squareX, 15, width - 15);
        squareY = constrain(squareY, 15, height - 15);
      }
      break;

    case 9:
      let huntCycle = frameCount % 300; 

      if (huntCycle < 180) {
        squareX += squareSpeedX;
        squareY += squareSpeedY;
        if (squareX > width - 15 || squareX < 15) squareSpeedX *= -1;
        if (squareY > height - 15 || squareY < 15) squareSpeedY *= -1;
      
      } else {
        let chaseSpeed = 4.5;
        let dx = circleX - squareX;
        let dy = circleY - squareY;
        let angle = atan2(dy, dx);
        squareX += cos(angle) * chaseSpeed;
        squareY += sin(angle) * chaseSpeed;
      }
      break;
      
    case 10:
      let pulseSpeed = 3.0 + sin(frameCount * 0.05) * 1.5;
      let dx_final = circleX - squareX;
      let dy_final = circleY - squareY;
      let angle_final = atan2(dy_final, dx_final);
      squareX += cos(angle_final) * pulseSpeed;
      squareY += sin(angle_final) * pulseSpeed;
      break;
  }
}

function showLevelComplete() {
  if (level === maxLevels) {
    showGameWon = true;
  } else {
    showCongrats = true;
  }
}

function showLossScreen() {
  showOops = true;
}

function replayLevel() {
  showCongrats = false;
  levelSelectButtons.forEach(btn => btn.hide());
  resetPositions();
  loop();
}

function nextLevel() {
  showCongrats = false;
  if (level < maxLevels) {
    level++;
  }
  levelSelectButtons.forEach(btn => btn.hide());
  resetPositions();
  loop();
}

function replayAfterLoss() {
  showOops = false;
  showGameWon = false; 
  levelSelectButtons.forEach(btn => btn.hide());
  resetPositions();
  loop();
}

function resetPositions() {
  circleX = 35;
  circleY = height / 2;

  triangleX = width - 50;
  triangleY = height / 2;

  squareX = width / 2;
  squareY = height / 2;
  squareDirection = 1;

  switch (level) {
    case 1:
      squareSpeedX = 0; squareSpeedY = 2;
      break;
    case 2:
      squareX = width * 0.75;
      squareY = height / 2;
      squareSpeedX = 3;
      squareSpeedY = 2.2;
      break;
    case 3:
      squareSpeedX = 0;
      squareSpeedY = 0;
      break;
    case 4:
      squareSpeedX = 0; squareSpeedY = 0;
      break;
    case 5:
      squareX = 150;
      squareY = height / 2;
      squareSpeedX = 5;
      squareSpeedY = 0;
      squareDirection = 1;
      break;
      
    case 6:
      squareX = 15;
      squareSpeedX = 7;
      squareSpeedY = 0;
      break;
    case 7:
      squareSpeedX = 0;
      squareSpeedY = 1.5;
      break;
    case 8:
      squareSpeedX = 0;
      squareSpeedY = 0;
      break;
    case 9:
      squareSpeedX = 4;
      squareSpeedY = 3;
      break;
    case 10:
      squareSpeedX = 0;
      squareSpeedY = 0;
      break;
  }
}