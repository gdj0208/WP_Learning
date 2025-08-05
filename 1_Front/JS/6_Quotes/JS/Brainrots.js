const brainRots = [
    { 
        name : "Tralalero Tralala",
        motive : "Shark and Nike"
    },
    { 
        name : "Bombardiro Crocodilo",
        motive : "Bomber and Crocodile"
    },
    { 
        name : "Tralalero Tralala",
        motive : "Shark and Nike"
    },
    { 
        name : "Tralalero Tralala",
        motive : "Shark and Nike"
    },
    { 
        name : "Tung 9 Sahur",
        motive : "Bat and Log"
    },
    { 
        name : "Lirili Larila",
        motive : "Cactus and Elephant"
    },
    { 
        name : "Boneca Ambalabu",
        motive : "Frog and Tire"
    },
    { 
        name : "Brr Brr Pataphim",
        motive : "Monkey and Tree"
    }
];

const rot = document.querySelector("#brainrot span:first-child");
const motive = document.querySelector("#brainrot span:last-child");

function setNameMotive() {
    brainRotNum = brainRots.length;

    num = Math.floor(Math.random() * brainRotNum);

    rot.innerText = brainRots[num].name;
    motive.innerText = brainRots[num].motive;
}
setNameMotive();