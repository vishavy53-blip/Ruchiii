const sections = {
    welcome: document.getElementById("welcome"),
    envelope: document.getElementById("envelope"),
    letter: document.getElementById("letter"),
    flowers: document.getElementById("flowers"),
    gallery: document.getElementById("gallery"),
    music: document.getElementById("music"),
    ending: document.getElementById("ending")
};

const openBtn = document.getElementById("openBtn");
const flowersBtn = document.getElementById("flowersBtn");
const galleryBtn = document.getElementById("galleryBtn");
const musicBtn = document.getElementById("musicBtn");
const endBtn = document.getElementById("endBtn");
const finalBtn = document.getElementById("finalBtn");

const typing = document.getElementById("typing");

const letter = `Dear Rucha 💗

Today and every day feels special with you.

You walked into my life and quietly became my favorite person.

I love your smile.
I love your laugh.
I love your kindness.
I love your heart.
I love every little thing that makes you... YOU.

No matter where life takes us...

I choose you.

Today.

Tomorrow.

Forever.

I love you endlessly. ❤️`;

function showSection(current, next) {
    current.classList.add("hidden");
    next.classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

openBtn.onclick = () => {
    showSection(sections.welcome, sections.envelope);
};

document.querySelector(".envelope-icon").onclick = () => {
    showSection(sections.envelope, sections.letter);
    typeLetter();
};

flowersBtn.onclick = () => {
    showSection(sections.letter, sections.flowers);
};

galleryBtn.onclick = () => {
    showSection(sections.flowers, sections.gallery);
};

musicBtn.onclick = () => {

    showSection(sections.gallery, sections.music);

    const song = document.getElementById("loveSong");

    if(song){

        song.play().catch(()=>{});

    }

};
endBtn.onclick = () => {
    showSection(sections.music, sections.ending);
};

function typeLetter() {

    typing.innerHTML = "";

    let i = 0;

    function type(){

        if(i < letter.length){

            typing.innerHTML += letter.charAt(i);

            i++;

            setTimeout(type,35);

        }

    }

    type();

}

finalBtn.onclick = () => {

    createHeartRain();

    createConfetti();
    showMagicStars();

    const box = document.createElement("div");

    box.className = "finalMessage";

    box.innerHTML = `
        <h1>💗 Forever Starts Here 💗</h1>
        <p>
        Rucha,<br><br>

        Out of billions of people... my heart found you.<br><br>

        Today and every day feels special because of you.<br><br>

        I choose you.<br>
        Today.<br>
        Tomorrow.<br>
        Forever. ❤️
        </p>
    `;

    document.body.appendChild(box);

};
function createHeartRain(){

    for(let i=0;i<120;i++){

        const heart=document.createElement("div");

        heart.innerHTML="💗";

        heart.style.position="fixed";
        heart.style.left=Math.random()*window.innerWidth+"px";
        heart.style.top="-50px";
        heart.style.fontSize=(18+Math.random()*24)+"px";
        heart.style.pointerEvents="none";
        heart.style.zIndex="99999";
        heart.style.transition="top 5s linear, opacity 5s linear";

        document.body.appendChild(heart);

        setTimeout(()=>{

            heart.style.top=(window.innerHeight+80)+"px";
            heart.style.opacity="0";

        },i*30);

        setTimeout(()=>{

            heart.remove();

        },6000);

    }

}
function createPetals() {

    const flowers = ["🌸","🌹","🌷","🤍"];

    setInterval(() => {

        const petal = document.createElement("div");

        petal.innerHTML = flowers[Math.floor(Math.random()*flowers.length)];

        petal.style.position = "fixed";
        petal.style.left = Math.random()*window.innerWidth + "px";
        petal.style.top = "-50px";
        petal.style.fontSize = (20 + Math.random()*25) + "px";
        petal.style.pointerEvents = "none";
        petal.style.zIndex = "9999";
        petal.style.transition = "top 8s linear, transform 8s linear";

        document.body.appendChild(petal);

        setTimeout(()=>{
            petal.style.top = window.innerHeight + 100 + "px";
            petal.style.transform =
            `translateX(${Math.random()*200-100}px) rotate(${Math.random()*720}deg)`;
        },100);

        setTimeout(()=>{
            petal.remove();
        },8500);

    },600);

}

createPetals();
document.addEventListener("mousemove",(e)=>{

    const spark=document.createElement("div");

    spark.innerHTML="✨";

    spark.style.position="fixed";
    spark.style.left=e.clientX+"px";
    spark.style.top=e.clientY+"px";
    spark.style.pointerEvents="none";
    spark.style.fontSize="16px";
    spark.style.zIndex="99999";

    document.body.appendChild(spark);

    setTimeout(()=>{
        spark.remove();
    },700);

});
function createButterflies(){

setInterval(()=>{

const butterfly=document.createElement("div");

butterfly.className="butterfly";

butterfly.innerHTML="🦋";

butterfly.style.left="-50px";

butterfly.style.top=Math.random()*window.innerHeight+"px";

butterfly.style.animationDuration=(8+Math.random()*6)+"s";

document.body.appendChild(butterfly);

setTimeout(()=>{
butterfly.remove();
},14000);

},2500);

}

createButterflies();
function createConfetti(){

const colors=[
"#ff4fa8",
"#ffd700",
"#00e5ff",
"#ffffff",
"#ff69b4"
];

for(let i=0;i<180;i++){

const piece=document.createElement("div");

piece.className="confetti";

piece.style.left=Math.random()*window.innerWidth+"px";

piece.style.background=
colors[Math.floor(Math.random()*colors.length)];

piece.style.animationDelay=Math.random()*2+"s";

document.body.appendChild(piece);

setTimeout(()=>{
piece.remove();
},6000);

}

}
function showMagicStars(){

const container=document.getElementById("magicStars");

container.innerHTML="";

const letters=[
"R","U","C","H","A"
];

letters.forEach((letter,index)=>{

const star=document.createElement("div");

star.className="magicStar";

star.innerHTML="⭐";

star.style.left=(20+index*15)+"%";

star.style.top="20%";

star.style.fontSize="45px";

container.appendChild(star);

const text=document.createElement("div");

text.className="magicStar";

text.innerHTML=letter;

text.style.left=(20+index*15)+"%";

text.style.top="30%";

text.style.fontSize="55px";

text.style.fontWeight="bold";

container.appendChild(text);

});

}