const board= document.querySelector('.board');  
const startBtn= document.querySelector('.start-btn');
const Modal= document.querySelector('.modal');
const restartBtn= document.querySelector('.restart-btn');
const startGameModal= document.querySelector('.start-game');
const gameOverModal= document.querySelector('.game-over');
const highScoreElement= document.querySelector('#high-score');
const scoreElement= document.querySelector('#score');
const timeElement= document.querySelector('#time');

const blockHeight=80;
const blockWidth=80;

let score=0;
let highScore=localStorage.getItem('highScore') || 0;
let time=0;
let seconds=0;
let minutes=0;

highScoreElement.innerText=highScore;

const rows = Math.floor(board.clientHeight/blockHeight);
const cols = Math.floor(board.clientWidth/blockWidth);
let intervalId = null;
let timerIntervalId = null;
const blocks=[];
let snake=[{
    x:1,y:3
}];
let direction = 'down';
let food = {x:Math.floor(Math.random()*rows), y:Math.floor(Math.random()*cols)};


function startTimer(){
    timerIntervalId=setInterval(()=>{
        seconds++;

        if(seconds === 60){
            minutes++;
            seconds=0;
        }

        timeElement.innerText=`${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    }, 1000);
}

function stopTimer(){
    clearInterval(timerIntervalId);
}


for(let row=0; row< rows; row++){
    for(let col=0; col< cols; col++){
        const block = document.createElement('div');
        block.classList.add('block');
        board.appendChild(block);
        block.innerText = `${row}-${col}`;
        blocks[`${row}-${col}`]= block;

    }
}

function render(){
    blocks[`${food.x}-${food.y}`].classList.add('food');


    let head = null;
    if(direction === 'left'){
        head = {x: snake[0].x, y: snake[0].y -1};
    }else if(direction === 'right'){
        head = {x: snake[0].x, y: snake[0].y +1};
    }else if(direction === 'up'){
        head = {x: snake[0].x -1, y: snake[0].y};
    }else if(direction === 'down'){
        head = {x: snake[0].x +1, y: snake[0].y};
    }

    if(head.x < 0 || head.x >= rows || head.y < 0 || head.y >= cols){
        clearInterval(intervalId);
        stopTimer();
        Modal.style.display='flex';
        startGameModal.style.display='none';
        gameOverModal.style.display='flex';

        return;
    }


    snake.forEach(segment=>{
        blocks[`${segment.x}-${segment.y}`].classList.remove('fill');
    });

    snake.unshift(head);
    snake.pop();

    if(head.x === food.x && head.y === food.y){
        blocks[`${food.x}-${food.y}`].classList.remove('food'); 
        food = {x:Math.floor(Math.random()*rows), y:Math.floor(Math.random()*cols)};
        blocks[`${food.x}-${food.y}`].classList.add('food');
        snake.unshift(head);
        score+=10;
        scoreElement.innerText=score;

        if(score > highScore){
            highScore=score;
            localStorage.setItem('highScore',highScore.toString());
            
        }

    }

    snake.forEach(segment=>{
        blocks[`${segment.x}-${segment.y}`].classList.add('fill');
    });
}

// intervalId=setInterval(()=>{
    


//     render();
// },400);

startBtn.addEventListener('click',()=>{
    Modal.style.display='none'; 
    startTimer();
    intervalId=setInterval(()=>{
        render();
    },400);


});

restartBtn.addEventListener("click",resetGame);

function resetGame(){
    blocks[`${food.x}-${food.y}`].classList.remove('food'); 
    snake.forEach(segment=>{
        blocks[`${segment.x}-${segment.y}`].classList.remove('fill');
    });
    clearInterval(intervalId);
    stopTimer();

    score=0;
    seconds=0;
    minutes=0;    
    timeElement.innerText=`00-00`;

    scoreElement.innerText=score;
    timeElement.innerText=time;
    highScoreElement.innerText=highScore;
    startTimer();

    Modal.style.display='none';
    snake=[{x:1,y:3}];
    food = {x:Math.floor(Math.random()*rows), y:Math.floor(Math.random()*cols)};    
    intervalId=setInterval(()=>{
        render();
    },400);
}

resetGame();

addEventListener('keydown',(e)=>{
     if(e.key === 'ArrowLeft'){
        direction = 'left';
     }else if(e.key === 'ArrowRight'){
        direction = 'right';
     }else if(e.key === 'ArrowUp'){
        direction = 'up';
     }else if(e.key === 'ArrowDown'){
        direction = 'down';
     }                      
});