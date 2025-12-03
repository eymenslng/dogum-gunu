
const flowerCanvas = document.getElementById('flowerCanvas');
const fctx = flowerCanvas.getContext('2d');
flowerCanvas.width = window.innerWidth;
flowerCanvas.height = window.innerHeight;

class Petal {
    constructor(angle, length, color){
        this.angle = angle;
        this.length = length;
        this.color = color;
        this.scale = 0;
        this.sway = Math.random()*0.05;
    }
    draw(cx, cy){
        fctx.save();
        fctx.translate(cx, cy);
        fctx.rotate(this.angle);
        fctx.beginPath();
        fctx.moveTo(0,0);
        fctx.bezierCurveTo(this.length*0.3*this.scale, -this.length*0.5*this.scale,
                            this.length*0.7*this.scale, -this.length*0.5*this.scale,
                            this.length*this.scale,0);
        fctx.bezierCurveTo(this.length*0.7*this.scale, this.length*0.5*this.scale,
                            this.length*0.3*this.scale, this.length*0.5*this.scale,
                            0,0);
        fctx.fillStyle = this.color;
        fctx.fill();
        fctx.restore();
    }
}

const petals = [];
const petalCount = 12;
for(let i=0;i<petalCount;i++){
    let angle = (i*2*Math.PI)/petalCount;
    let color = `hsl(${Math.random()*50+330}, 80%, 70%)`;
    petals.push(new Petal(angle, 100, color));
}

let bloomProgress = 0;

function drawFlower(){
    fctx.clearRect(0,0,flowerCanvas.width,flowerCanvas.height);
    const cx = flowerCanvas.width/2;
    const cy = flowerCanvas.height/2 - 50;
    bloomProgress += 0.02;
    petals.forEach(p=>{
        if(p.scale < 1) p.scale += bloomProgress*0.05;
        p.angle += Math.sin(Date.now()*0.001)*0.001;
        p.draw(cx, cy);
    });
    // Çiçek merkezi
    fctx.beginPath();
    fctx.arc(cx,cy,30,0,2*Math.PI);
    fctx.fillStyle='gold';
    fctx.fill();
    requestAnimationFrame(drawFlower);
}
drawFlower();


window.addEventListener('load',()=>{
    const letter = document.getElementById('letter');
    setTimeout(()=>{letter.classList.add('show');},3000);
});


document.getElementById('showNote').addEventListener('click',()=>{
    document.getElementById('note').style.display='block';
    startConfetti();
    startBalloons();
    startSparkles();
});


const confettiCanvas = document.getElementById('confettiCanvas');
const ctx = confettiCanvas.getContext('2d');
confettiCanvas.width = window.innerWidth;
confettiCanvas.height = window.innerHeight;
let confettiParticles = [];

function createConfetti(){
    for(let i=0;i<250;i++){
        confettiParticles.push({
            x:Math.random()*confettiCanvas.width,
            y:Math.random()*confettiCanvas.height - confettiCanvas.height,
            r:Math.random()*6+4,
            d:Math.random()*10+5,
            color:`hsl(${Math.random()*360},100%,50%)`,
            tilt:Math.floor(Math.random()*10)-10,
            tiltAngleIncremental: Math.random()*0.07+0.05,
            tiltAngle:0
        });
    }
}
function drawConfetti(){
    ctx.clearRect(0,0,confettiCanvas.width,confettiCanvas.height);
    confettiParticles.forEach(p=>{
        ctx.beginPath();
        ctx.lineWidth=p.r/2;
        ctx.strokeStyle=p.color;
        ctx.moveTo(p.x+p.tilt+p.r/2,p.y);
        ctx.lineTo(p.x+p.tilt,p.y+p.tilt+p.r/2);
        ctx.stroke();
        p.tiltAngle+=p.tiltAngleIncremental;
        p.y+=(Math.cos(p.d)+3+p.r/2)/2;
        p.tilt=Math.sin(p.tiltAngle)*15;
        if(p.y>confettiCanvas.height){ p.y=-10; p.x=Math.random()*confettiCanvas.width; }
    });
}
function startConfetti(){ createConfetti(); setInterval(drawConfetti,20); }

// ----------- Balonlar -------------
const balloonCanvas = document.getElementById('balloonCanvas');
const bctx = balloonCanvas.getContext('2d');
balloonCanvas.width = window.innerWidth;
balloonCanvas.height = window.innerHeight;
let balloons = [];
function createBalloons(){
    for(let i=0;i<25;i++){
        balloons.push({
            x:Math.random()*balloonCanvas.width,
            y:balloonCanvas.height+Math.random()*200,
            radius:Math.random()*20+15,
            color:`hsl(${Math.random()*360},70%,60%)`,
            speed:Math.random()*2+1
        });
    }
}
function drawBalloons(){
    bctx.clearRect(0,0,balloonCanvas.width, balloonCanvas.height);
    balloons.forEach(b=>{
        bctx.beginPath();
        bctx.arc(b.x,b.y,b.radius,0,2*Math.PI);
        bctx.fillStyle=b.color;
        bctx.fill();
        b.y-=b.speed;
        if(b.y+b.radius<0){ b.y=balloonCanvas.height+50; b.x=Math.random()*balloonCanvas.width; }
    });
}
function startBalloons(){ createBalloons(); setInterval(drawBalloons,20); }

// ----------- Sparkles -------------
const sparkleCanvas = document.getElementById('sparkleCanvas');
const sctx = sparkleCanvas.getContext('2d');
sparkleCanvas.width = window.innerWidth;
sparkleCanvas.height = window.innerHeight;
let sparkles = [];
function createSparkles(){
    for(let i=0;i<100;i++){
        sparkles.push({x:Math.random()*sparkleCanvas.width,y:Math.random()*sparkleCanvas.height,r:Math.random()*3+1,opacity:Math.random()});
    }
}
function drawSparkles(){
    sctx.clearRect(0,0,sparkleCanvas.width,sparkleCanvas.height);
    sparkles.forEach(sp=>{
        sctx.beginPath();
        sctx.arc(sp.x,sp.y,sp.r,0,2*Math.PI);
        sctx.fillStyle=`rgba(255,255,255,${sp.opacity})`;
        sctx.fill();
        sp.opacity+=0.02; if(sp.opacity>1) sp.opacity=0;
    });
    requestAnimationFrame(drawSparkles);
}
function startSparkles(){ createSparkles(); drawSparkles(); }

// ----------- Resize -------------
window.addEventListener('resize',()=>{
    flowerCanvas.width=window.innerWidth; flowerCanvas.height=window.innerHeight;
    confettiCanvas.width=window.innerWidth; confettiCanvas.height=window.innerHeight;
    balloonCanvas.width=window.innerWidth; balloonCanvas.height=window.innerHeight;
    sparkleCanvas.width=window.innerWidth; sparkleCanvas.height=window.innerHeight;
});
