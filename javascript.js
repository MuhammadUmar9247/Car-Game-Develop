const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

canvas.width=400;
canvas.height=600;

const laneWidth = canvas.width /3;
let gravity = 0.6;
let speed = 5;
let score = 0;
let gameOver = false;

let player = {
    lane:1,
    x:0,
    y:0,
    width:40,
    height:60,
    velocityY:0,
    jumping:false,
    sliding:false
};

player.x = player.lane * laneWidth + laneWidth/2 - player.width/2;
player.y = 500;

let obstacles = [];

function drawPlayer(){
    ctx.fillStyle = player.sliding ? "cyan" : "yellow";
    ctx.fillRect(player.x, player.y, player.width, player.height);
}

function updatePlayer(){

    player.x = player.lane * laneWidth + laneWidth/2 - player.width/2;

    if(player.jumping){
        player.velocityY += gravity;
        player.y += player.velocityY;

        if(player.y >= 500){
            player.y = 500;
            player.jumping = false;
            player.velocityY = 0;
        }
    }
}

function createObstacle(){

    let lane = Math.floor(Math.random()*3);

    obstacles.push({
        lane:lane,
        y:-60,
        width:40,
        height:60
    });
}

function drawObstacles(){

    ctx.fillStyle="red";

    for(let i=0;i<obstacles.length;i++){

        let obs = obstacles[i];

        obs.y += speed;

        let obsX = obs.lane * laneWidth + laneWidth/2 - obs.width/2;

        ctx.fillRect(obsX, obs.y, obs.width, obs.height);

        // collision
        if(
            obs.lane === player.lane &&
            obs.y + obs.height > player.y &&
            obs.y < player.y + player.height
        ){
            gameOver = true;
        }

        if(obs.y > canvas.height){
            obstacles.splice(i,1);
            score++;
        }
    }
}

function drawLanes(){

    ctx.strokeStyle="white";
    ctx.lineWidth=2;

    ctx.beginPath();
    ctx.moveTo(laneWidth,0);
    ctx.lineTo(laneWidth,canvas.height);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(laneWidth*2,0);
    ctx.lineTo(laneWidth*2,canvas.height);
    ctx.stroke();
}

function drawScore(){
    ctx.fillStyle="white";
    ctx.font="20px Arial";
    ctx.fillText("Score: "+score,10,30);
}

function gameLoop(){

    if(gameOver){
        ctx.fillStyle="white";
        ctx.font="30px Arial";
        ctx.fillText("GAME OVER",100,300);
        return;
    }

    ctx.clearRect(0,0,canvas.width,canvas.height);

    updatePlayer();
    drawLanes();
    drawPlayer();
    drawObstacles();
    drawScore();

    speed += 0.002;

    requestAnimationFrame(gameLoop);
}

document.addEventListener("keydown",function(e){

    if(e.key === "ArrowLeft" && player.lane > 0){
        player.lane--;
    }

    if(e.key === "ArrowRight" && player.lane < 2){
        player.lane++;
    }

    if(e.key === "ArrowUp" && !player.jumping){
        player.jumping = true;
        player.velocityY = -12;
    }

    if(e.key === "ArrowDown" && !player.jumping){
        player.sliding = true;
        player.height = 30;

        setTimeout(()=>{
            player.height = 60;
            player.sliding = false;
        },500);
    }

});

setInterval(createObstacle,1400);

gameLoop();
