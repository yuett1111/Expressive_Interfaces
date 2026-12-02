// cover page 
const storyCover = document.getElementById("storyCover");
const beginStoryBtn = document.getElementById("beginStoryBtn");
const scene1Content = document.getElementById("scene1Content");

beginStoryBtn.addEventListener("click", function () {
    storyCover.hidden = true;
    scene1Content.hidden = false;
    playBtn.focus();
});

// scene 1
const scene1 = document.getElementById("scene1");
const scene2 = document.getElementById("scene2");
const scene3 = document.getElementById("scene3");
const scene4 = document.getElementById("scene4");
const scene5 = document.getElementById("scene5");
const scene6 = document.getElementById("scene6");

const candleCanvas = document.getElementById("candleCanvas");
const ctx = candleCanvas.getContext("2d");

const smokeLayer = document.getElementById("smokeLayer");
const storyText = document.getElementById("storyText");
const playBtn = document.getElementById("playBtn");
const helmetBtn = document.getElementById("helmetBtn");
const birthdaySong = document.getElementById("birthdaySong");

const birthdayScene = document.getElementById("birthdayScene");
const memoryBtn = document.getElementById("memoryBtn");
const memoryScene = document.getElementById("memoryScene");
const memoryImage = document.getElementById("memoryImage");
const memoryIntro = document.getElementById("memoryIntro");
const memoryCaption = document.getElementById("memoryCaption");
const nextMemoryBtn = document.getElementById("nextMemoryBtn");

// Candles and flames.
const candlePositions = [302, 330, 358, 386, 414, 442, 470, 498];
const candleY = 180;

let candlesLit = 0;

function drawCandle(x, y, isLit) {
    ctx.fillStyle = "#fabcbc";
    ctx.fillRect(x - 4, y, 8, 25);

    ctx.fillStyle = "#4a3030";
    ctx.fillRect(x - 1, y - 5, 2, 5);

    //   Orange flame shape.
    if (isLit) {
    ctx.fillStyle = "#ffad53";
    ctx.beginPath();
    ctx.ellipse(x, y - 11, 5, 9, 0, 0, Math.PI * 2);
    ctx.fill();
    // Yellow flame shape. 
    ctx.fillStyle = "#fff1a8";
    ctx.beginPath();
    ctx.ellipse(x, y - 8, 2.5, 4, 0, 0, Math.PI * 2);
    ctx.fill();
    }
}

// Lighting candles.
function drawCandles() {
  ctx.clearRect(0, 0, candleCanvas.width, candleCanvas.height);
  for (let i = 0; i < candlePositions.length; i++) {
    const isLit = i < candlesLit;
    drawCandle(candlePositions[i], candleY, isLit);
  }
}

// Smoke puff animation.
function showSmoke() {
    let frame = 0;
    const totalFrames = 100;

    function animateSmoke() {
        drawCandles();

        const smokeY = candleY - 5 - frame * 0.3;
        ctx.fillStyle = "rgba(230, 225, 230, 0.6)";

        for (let i = 0; i < candlePositions.length; i++) {
            ctx.beginPath();
            ctx.ellipse(candlePositions[i], smokeY, 2, 7, 0, 0, Math.PI * 2);;
            ctx.fill();
        }

        if (frame < totalFrames) {
            frame++;
            requestAnimationFrame(animateSmoke);
        } else {
            drawCandles(); 
        }
    }
  animateSmoke();
}

function handleBirthdayClick() {
    const totalCandles = candlePositions.length;

    if (candlesLit === totalCandles) {
        candlesLit = 0;
        showSmoke();

        storyText.textContent = "The flames go out. I keep my eyes closed for a moment.";
        playBtn.hidden = true;
        memoryBtn.hidden = false;
        memoryBtn.focus();
        return;
    }

  // Play birthday song audio when first candle is lit.
  if (candlesLit === 0 && birthdaySong) {
    birthdaySong.volume = 0.15;
    birthdaySong.play().catch(function () {
    });
  }

  candlesLit++;
  drawCandles();
    if (candlesLit === totalCandles) {
        storyText.textContent = "All eight candles are lit. I close my eyes and make a wish.";
        playBtn.textContent = "Make a wish and blow them out";
    } else {
        storyText.textContent = candlesLit + " of " + totalCandles + " candles lit.";
    }
}

playBtn.addEventListener("click", handleBirthdayClick);
drawCandles();

// memory scene
const memoryImages = [
    "images/memory1.png",
    "images/memory2.png",
    "images/memory3.png",
    "images/memory4.png",
    "images/memory5.png"
];

const memoryCaptions = [
    "Mom let me lick the spoon when we made my cake. Dad told me to close my eyes and make a wish. I wished for a bike basket big enough to carry both my lunch and Mina's.",
    "Dad held the back of my bike while I pedalled. When I looked back, he was a few steps behind me, grinning. I'd been doing it all by myself.",
    "Mina said if we kicked hard enough, our shoes might touch the sky. We laughed so much that I forgot to keep kicking.",
    "Mina called me over when the first little leaf came up. It was smaller than my fingernail, but I drew it big enough to fill the whole page.",
    "Every night, I tucked my bunny under the blanket beside me, just like Mom did for me."
];

let memoryIndex = 0;

function showMemory() {
    memoryImage.src = memoryImages[memoryIndex];
    memoryImage.alt = "";
    memoryCaption.textContent = memoryCaptions[memoryIndex];

  if (memoryIndex === memoryImages.length - 1) {
    nextMemoryBtn.textContent = "Back to this morning";
  }
}

memoryBtn.addEventListener("click", function () {
    birthdayScene.hidden = true;
    storyText.hidden = true;
    memoryBtn.hidden = true;
    memoryScene.hidden = false;
    memoryIntro.hidden = false;

    showMemory();
    nextMemoryBtn.focus();
});

nextMemoryBtn.addEventListener("click", function () {
    memoryIntro.hidden = true;
    memoryIndex = memoryIndex + 1;

    if (memoryIndex < memoryImages.length) {
        showMemory();
    } else {
    memoryImage.src = "images/morningHallway.png";
    memoryImage.alt = "A hallway with a schoolbag and bike helmet by the door.";
    memoryCaption.textContent = "Mom calls, “Time for school!” Tap the helmet inside the square to pick it up.";

    if (birthdaySong) {
        birthdaySong.pause();
    }

    nextMemoryBtn.hidden = true;
    helmetBtn.hidden = false;
    helmetBtn.focus();
  }
});

helmetBtn.addEventListener("click", function () {
    memoryCaption.textContent = "I buckled my helmet and wheeled my bike outside.";
    helmetBtn.hidden = true;
});

// scene 2
const radioImage = document.getElementById("radioImage");
const radioStory = document.getElementById("radioStory");
const familyBtn = document.getElementById("familyBtn");
const radioBtn = document.getElementById("radioBtn");
const tuningControls = document.getElementById("tuningControls");
const radioDial = document.getElementById("radioDial");
const radioNeedle = document.getElementById("radioNeedle");
const radioMessage = document.getElementById("radioMessage");
const rescueBtn = document.getElementById("rescueBtn");
const suddenNoise = document.getElementById("suddenNoise");
const radioStatic = document.getElementById("radioStatic");
const radioBroadcast = document.getElementById("radioBroadcast");
const announcement = "Emergency broadcast. Fighting has reached the area. Stay in a safe place and wait for rescue teams. Keep this station on for updates.";

// transition to scene 2
helmetBtn.addEventListener("click", function () {
    scene1.hidden = true;
    scene2.hidden = false;

    radioStory.textContent = "I buckled my helmet. Mina was waiting for me. Then the hallway shook.";

    radioImage.classList.add("hallwayShake");
    suddenNoise.volume = 0.4;
    suddenNoise.play().catch(function () {});

    setTimeout(function () {
        radioStory.textContent =
        "I froze for a second, then turned and ran back to Mom and Dad.";
        familyBtn.hidden = false;
        familyBtn.focus();
    }, 600);
});

familyBtn.addEventListener("click", function () {
    suddenNoise.pause(); 
    familyBtn.hidden = true;

    radioImage.classList.remove("hallwayShake");
    radioImage.src = "images/familyRadio.png";
    radioImage.alt = "My family gathered around the radio at home.";

    radioStory.textContent = "Mom held my hand. Dad looked down at his phone. “The connection's gone. Let's try the radio.”";

    radioBtn.hidden = false;
    radioBtn.focus();
});

// radio scene
radioBtn.addEventListener("click", function () {
    radioBtn.hidden = true;
    tuningControls.hidden = false;
    radioNeedle.hidden = false;

    radioStory.textContent =
    "There's only static. Turn the dial slowly and listen for a voice.";

    radioStatic.volume = 0.25;
    radioStatic.play().catch(function () {});
    radioDial.focus();
});

let stationFound = false;

radioDial.addEventListener("input", function () {
    const dialPosition = Number(radioDial.value);
    const distance = Math.abs(dialPosition - 70);

    radioNeedle.style.setProperty("--dialPosition", dialPosition + "%");

// When station is found
if (distance <= 5) {
    radioStory.textContent = "The static clears. We can finally hear a voice.";
    radioMessage.textContent = announcement;
    radioMessage.hidden = false;
    rescueBtn.hidden = false;

if (!stationFound) {
    radioStatic.pause();
    radioBroadcast.volume = 0.6;
    radioBroadcast.loop = true;
    radioBroadcast.play().catch(function () {});
    }

// As it gets closer to the station, the static volume decreases and the broadcast volume increases.
    stationFound = true;
  } else {
    radioMessage.hidden = true;
    rescueBtn.hidden = true;

    if (distance <= 15) {
      radioStatic.volume = 0.12;
      radioStory.textContent = "I can almost hear a voice. Keep tuning slowly.";
    } else {
      radioStatic.volume = 0.25;
      radioStory.textContent = "There's only static. Try another spot on the dial.";
    }

    if (stationFound) {
      radioBroadcast.pause();
      radioStatic.play().catch(function () {});
    }

    stationFound = false;
  }
});

// transition to scene 3
rescueBtn.addEventListener("click", function () {
    radioStatic.pause();
    radioBroadcast.pause();
    suddenNoise.pause();

    scene2.hidden = true;
    scene3.hidden = false;
    startRescue();
});

// scene 3
const walkImage = document.getElementById("walkImage");
const rescueStory = document.getElementById("rescueStory");
const rescueSound = document.getElementById("rescueSound");

const bunnyBtn = document.getElementById("bunnyBtn");
const photoBtn = document.getElementById("photoBtn");
const notebookBtn = document.getElementById("notebookBtn");
const frontDoorBtn = document.getElementById("frontDoorBtn");
const shelterDoorBtn = document.getElementById("shelterDoorBtn");

let packedItem = "";

const reduceWalkMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function startRescue() {
    rescueSound.volume = 0.35;
    rescueSound.play().catch(function () {});
}

function takeItem(item) {
    packedItem = item;

    bunnyBtn.hidden = true;
    photoBtn.hidden = true;
    notebookBtn.hidden = true;

    walkImage.src = "images/morningHallway.png";
    walkImage.alt = "Our dark hallway, with the front door ahead.";
    walkImage.classList.add("darkWalk");

    rescueStory.textContent =
    "I grabbed " + packedItem + ". Mom took my hand. “It's time to go.” Tap the front door.";

    frontDoorBtn.hidden = false;
    frontDoorBtn.focus();
}

bunnyBtn.addEventListener("click", function () {
    takeItem("my bunny");
});

photoBtn.addEventListener("click", function () {
    takeItem("our family photo");
});

notebookBtn.addEventListener("click", function () {
    takeItem("my school notebook");
});

// zooming out of the house and walking to the shelter
frontDoorBtn.addEventListener("click", function () {
    rescueSound.pause();
    frontDoorBtn.hidden = true;

    walkImage.src = "images/lookBack.png";
    walkImage.alt = "Our house with its window still lit.";
    rescueStory.textContent = "I turned back to see our house one last time.";

    let startTime = null;

    function animateWalk(timestamp) {
        if (startTime === null) {
            startTime = timestamp;
    }

    const elapsed = timestamp - startTime;
    const progress = Math.min(elapsed / 5000, 1);

    if (!reduceWalkMotion) {
      const scale = 1.3 - progress * 0.3;
      walkImage.style.transform = "scale(" + scale + ")";
    }

    if (progress < 1) {
      requestAnimationFrame(animateWalk);
    } else {
      showShelterArrival();
    }
  }

  requestAnimationFrame(animateWalk);
});

function showShelterArrival() {
    walkImage.style.transform = "";
    walkImage.classList.remove("darkWalk");
    walkImage.src = "images/shelterArrival.png";
    walkImage.alt = "The girl cries beside her family outside the shelter.";

    rescueStory.textContent =
    "By the time we reached the shelter, I was crying. I held " +
    packedItem + " close. Dad said he had to leave to serve in the military. " +
    "I held his hand a little tighter." +
    "Tap the shelter door to go inside.";

    shelterDoorBtn.hidden = false;
    shelterDoorBtn.focus();
}

shelterDoorBtn.addEventListener("click", function () {
    rescueSound.pause();
    scene3.hidden = true;
    scene4.hidden = false;
});

// scene 4
const tentFlapView = document.getElementById("tentFlapView");
const outsideTent = document.getElementById("outsideTent");
const tentStory = document.getElementById("tentStory");
const peekBtn = document.getElementById("peekBtn");
const returnTentBtn = document.getElementById("returnTentBtn");

const warCanvas = document.getElementById("warCanvas");
const warCtx = warCanvas.getContext("2d");

const outsideSound = document.getElementById("outsideSound");

let warFrame = 0;
const circleX = [150, 250, 350, 450, 550, 650];
const circleY = circleX.map(() => 80 + Math.random() * 40);

function drawCircles() {
    warCtx.clearRect(0, 0, warCanvas.width, warCanvas.height);
    warCtx.fillStyle = "rgba(139, 36, 36, 0.65)";

  for (let i = 0; i < circleX.length; i++) {
    warCtx.beginPath();
    warCtx.arc(circleX[i], circleY[i], 5, 0, Math.PI * 2);
    warCtx.fill();
  }
}

function animateWar() {
    drawCircles();

    for (let i = 0; i < circleY.length; i++) {
    circleY[i] += 2;

    if (circleY[i] > 320) {
        circleY[i] = 80 + Math.random() * 40;
    }
  }

    warFrame = requestAnimationFrame(animateWar);
}

peekBtn.addEventListener("click", function () {
    tentFlapView.hidden = true;
    outsideTent.hidden = false;
    returnTentBtn.hidden = false;

    tentStory.textContent = "I lifted the flap. Three planes roared overhead, and my hands started shaking. I dropped the flap and scrambled back to Mom.";

    outsideSound.volume = 0.05;
    outsideSound.play().catch(console.error);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    drawCircles();
    } else {
    animateWar();
    }

    returnTentBtn.focus();
});

returnTentBtn.addEventListener("click", function () {
    cancelAnimationFrame(warFrame);
    outsideSound.pause();

    scene4.hidden = true;
    document.getElementById("scene5").hidden = false;
});

// scene 5
const breadPicture = document.getElementById("breadPicture");
const breadImage = document.getElementById("breadImage");
const tentShade = document.getElementById("tentShade");
const breadStory = document.getElementById("breadStory");
const flashlightBtn = document.getElementById("flashlightBtn");
const breadBtn = document.getElementById("breadBtn");
const wishForm = document.getElementById("wishForm");
const wishInput = document.getElementById("wishInput");

function moveFlashlight(event) {
    const picture = breadPicture.getBoundingClientRect();
    const x = event.clientX - picture.left;
    const y = event.clientY - picture.top;

    tentShade.style.setProperty("--light-x", x + "px");
    tentShade.style.setProperty("--light-y", y + "px");
}

flashlightBtn.addEventListener("click", function () {
    tentShade.classList.add("flashlightOn");
    breadPicture.classList.add("searching");
    breadBtn.hidden = false;

    breadPicture.addEventListener("pointermove", moveFlashlight);
    breadPicture.addEventListener("pointerdown", moveFlashlight);

    breadStory.textContent =
    "Move the light around the tent. Tap the bread when you find it.";

    flashlightBtn.hidden = true;
    breadPicture.setAttribute("tabindex", "-1");
    breadPicture.focus();
});

breadBtn.addEventListener("focus", function () {
    tentShade.style.setProperty("--light-x", "24%");
    tentShade.style.setProperty("--light-y", "72%");
});

breadBtn.addEventListener("click", function () {
    breadBtn.hidden = true;
    tentShade.hidden = true;
    breadPicture.classList.remove("searching");

    breadImage.src = "images/familyBread.png";
    breadImage.alt = "The girl and her parents share bread under a blanket.";

    breadStory.textContent = "Mom tore the bread in two and gave me the bigger piece. She tucked the blanket around us, and I leaned against her. I thought about the wish I'd made that morning. If I could make it again, I'd wish for Dad to come home.";

    wishForm.hidden = false;
    wishInput.focus();
});

wishForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const wish = wishInput.value.trim();
    if (wish === "") {
    wishInput.focus();
    return;
    }

  wishForm.hidden = true;
  breadStory.textContent =
    "I hope we get to have ordinary days again. Breakfast at home. " +
    "Biking to school with Mina. Everyone coming home safe. " +
    "I wish I could " + wish;

  setTimeout(function () {
    breadStory.textContent =
        "I'm so tired, and I'm still hungry. I tried to open my eyes, " +
        "but they kept closing. I held on to Mom's hand.";
    breadPicture.classList.add("eyesClosing");

    setTimeout(function () {
      document.getElementById("scene5").hidden = true;
      document.getElementById("scene6").hidden = false;
    }, 3500);
  }, 3000);
});

// Scene 6
const hospitalView = document.getElementById("hospitalView");
const hospitalBubble = document.getElementById("hospitalBubble");
const hospitalStory = document.getElementById("hospitalStory");

const momBtn = document.getElementById("momBtn");
const dadBtn = document.getElementById("dadBtn");
const minaBtn = document.getElementById("minaBtn");
const windowBtn = document.getElementById("windowBtn");

const ordinaryView = document.getElementById("ordinaryView");
const ordinaryImage = document.getElementById("ordinaryImage");
const ordinaryCaption = document.getElementById("ordinaryCaption");
const ordinarySound = document.getElementById("ordinarySound");
const endingText = document.getElementById("endingText");
const rememberedWish = document.getElementById("rememberedWish");
const communityLights = ordinaryView.querySelectorAll(".communityLights button");

let heardMom = false;
let heardDad = false;
let heardMina = false;

let ordinaryIndex = 0;
let furthestOrdinaryIndex = 0;

const ordinaryImages = [
    "images/afterWar.png",
    "images/rebuildingCommunity.png",
    "images/ordinaryBreakfast.png",
    "images/ordinaryBikeRide.png",
    "images/ordinaryHome.png",
    "images/peacefulCommunity.png"
];

const ordinaryCaptions = [
    "When the fighting stopped, I saw families crying in the street. I held Mom's hand a little tighter. I was glad we were safe, and I wished everyone could go home too.",
    "Our neighbours carried away broken bricks. Then the builders put up new walls. Every time we passed, there was a little more of our street to recognize.",
    "The first morning we ate breakfast at home again, Mom asked if I wanted the last piece of toast. I said yes. We had enough for everyone.",
    "One morning, I heard Mina ring her bell at the corner again. I shouted that we were going to be late. She laughed and pedalled faster.",
    "Dad opened the door before I could knock. From the kitchen, Mom called, “Wash your hands!” I hadn't realized how much I missed hearing that.",
    "Mom, Dad, Mina, and I stood on our street and watched the white doves fly over the new rooftops. Then Mina asked if I wanted to ride to school again tomorrow. I said I'd meet her at the corner."
];

function showHospitalBubble(message, position) {
    hospitalBubble.textContent = message;
    hospitalBubble.className = position;
    hospitalBubble.hidden = false;

    // Reveal the window after the reader talks to all three people.
    if (heardMom && heardDad && heardMina && windowBtn.hidden) {
        windowBtn.hidden = false;
        hospitalStory.textContent =
            "Tap the window to see what happened after the fighting stopped.";
    }
}

momBtn.addEventListener("click", function () {
    heardMom = true;
    showHospitalBubble(
        "Mom: “You're awake. I'm right here, sweetheart. The fighting has stopped. We're safe.”",
        "momBubble"
    );
});

dadBtn.addEventListener("click", function () {
    heardDad = true;
    showHospitalBubble(
        "Dad: “Hey, birthday girl. I'm back from the war. I missed you so much.”",
        "dadBubble"
    );
});

minaBtn.addEventListener("click", function () {
    heardMina = true;
    showHospitalBubble(
        "Mina: “I missed you so much. I'm so glad you're okay. I can't wait for our ordinary days again. Can we ride to school together when you feel better?”",
        "minaBubble"
    );
});

const readEndingBtn = document.getElementById("readEndingBtn");
const restartLifeBtn = document.getElementById("restartLifeBtn");

function showOrdinaryPicture() {
    ordinaryImage.src = ordinaryImages[ordinaryIndex];
    ordinaryCaption.textContent = ordinaryCaptions[ordinaryIndex];

    for (let i = 0; i < communityLights.length; i++) {
        const light = communityLights[i];

        light.classList.toggle("isLit", i <= furthestOrdinaryIndex);
        light.disabled = i > furthestOrdinaryIndex + 1;

        if (i === ordinaryIndex) {
            light.setAttribute("aria-current", "step");
        } else {
            light.removeAttribute("aria-current");
        }
    }

    // Show the button only while viewing the sixth picture.
    const isLastPicture = ordinaryIndex === ordinaryImages.length - 1;
    readEndingBtn.hidden = !isLastPicture;
}

windowBtn.addEventListener("click", function () {
    hospitalView.hidden = true;
    ordinaryView.hidden = false;

    ordinarySound.volume = 0.35;
    ordinarySound.play().catch(console.error);

    showOrdinaryPicture();
    communityLights[0].focus();
});

for (let i = 0; i < communityLights.length; i++) {
    communityLights[i].addEventListener("click", function () {
        ordinaryIndex = i;
        furthestOrdinaryIndex = Math.max(furthestOrdinaryIndex, i);
        showOrdinaryPicture();
    });
}

readEndingBtn.addEventListener("click", function () {
    const finalWish = wishInput.value.trim();

    if (finalWish !== "") {
        rememberedWish.querySelector("em").textContent = "I wish I could " + finalWish;
    }

    scene1Content.hidden = true;
    endingText.hidden = false;
    rememberedWish.focus();
});

restartLifeBtn.addEventListener("click", function () {
    window.location.reload();
});

// Sound and Restart controls
const soundToggleBtn = document.getElementById("soundToggleBtn");
const restartBtn = document.getElementById("restartBtn");
const storyAudio = document.querySelectorAll("audio");

let soundMuted = false;

soundToggleBtn.addEventListener("click", function () {
    soundMuted = !soundMuted;

    for (const audio of storyAudio) {
        audio.muted = soundMuted;
    }

    soundToggleBtn.textContent = soundMuted ? "Sound: Off" : "Sound: On";
});

restartBtn.addEventListener("click", function () {
    window.location.reload();
});