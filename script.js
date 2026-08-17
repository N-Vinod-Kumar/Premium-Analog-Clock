
const clock = document.getElementById("clock");

for(let i = 1; i <= 12; i++){

    const num = document.createElement("div");

    num.className = "number";

    num.innerText = i;

    const angle = i * 30;

    const radius = 120;

    const x =
        Math.sin(angle * Math.PI / 180) * radius;

    const y =
        -Math.cos(angle * Math.PI / 180) * radius;

    num.style.transform =
        `translate(${x}px, ${y}px)`;

    clock.appendChild(num);
}



function updateClock(){

    const now = new Date();

    const sec =
        now.getSeconds() +
        now.getMilliseconds() / 1000;

    const min =
        now.getMinutes() +
        sec / 60;

    const hr =
        now.getHours() % 12 +
        min / 60;



    const secDeg = sec * 6;

    const minDeg = min * 6;

    const hrDeg = hr * 30;



    document.getElementById("second").style.transform =
        `rotate(${secDeg}deg)`;

    document.getElementById("minute").style.transform =
        `rotate(${minDeg}deg)`;

    document.getElementById("hour").style.transform =
        `rotate(${hrDeg}deg)`;



    let h = now.getHours();

    let m = now.getMinutes();

    let s = now.getSeconds();


    if(h < 10){
        h = "0" + h;
    }

    if(m < 10){
        m = "0" + m;
    }

    if(s < 10){
        s = "0" + s;
    }


    document.getElementById("digital").innerText =
        `${h}:${m}:${s}`;



    document.getElementById("date").innerText =
        now.toDateString();



    const deg = sec * 6;

    document.getElementById("ring").style.background =
        `conic-gradient(
            #00eaff ${deg}deg,
            transparent ${deg}deg
        )`;


    requestAnimationFrame(updateClock);
}


updateClock();