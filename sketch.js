let mainMenuFrames = [];
let bedroomFrame;
let bedroomOpenDrawerFrame;
let windowViewFrame;
let shelfCloseupFrame;
let familiarBoyFrame;
let tableClosedFrame;
let tableLeftOpenFrame;
let tableRightOpenFrame;
let tableBothOpenFrame;
let tableRightOpenNoKeyFrame;
let tableBothOpenNoKeyFrame;
let currentFrame = 0;
let lastFrame = -1;
let gameLogo;
let playButton;
let continueButton;
let dialogueBox;
let dialogueName;
let dialogueText;
let menuMusic;
let morningAmbience;
let storyAmbientMusic;
let familiarBoyMusic;
let textPopUpSound;
let doorLockedSound;
let doorUnlockingSound;
let keyPickUpSound;
let openDrawerSound;
let gameState = "menu";
let introStartedAt = 0;
let transitionStartedAt = 0;
let storyStartedAt = 0;
let groceryStoryStep = 0;
let dialogueLocked = false;
let dialogueJustClosedAt = -1;
let hasKey = false;
let menuFont;
let introTextFrames = [];
let leftDrawerOpen = false;
let rightDrawerOpen = false;
let keyPickedUp = false;

let lastInteractionTime = 0;
let idleMonologueShown = false;
let inputLockedUntil = 0;
let doorLeaveMonologueShown = false;
let doorUnlockMonologuePending = false;
let storyTextFrames = [];
let boySceneStartedAt = 0;
let boyDialogueIndex = 0;
let boyReturnFadeStartedAt = 0;
let nextBoyDialogueAllowedAt = 0;
let finalBedroomStartedAt = 0;
let finalFadeStartedAt = 0;
let endTextFrame;

const boyDialogueLines = [
  {
    speaker: "",
    text: "Junho? What are you doing here?! I thought you went on a trip to Gyeongju."
  },
  {
    speaker: "Junho",
    text: "Oh, Junseo! I've actually had some plans with my family so I had to cancel that trip."
  },
  {
    speaker: "Junho",
    text: "Have you found your precious soju bottle yet?"
  },
  {
    speaker: "Junseo",
    text: "I am still looking for it. Any ideas where I left it?"
  },
  {
    speaker: "Junho",
    text: "How should I know? You're the one that got drunk at the bar last night, don't you remember?"
  },
  {
    speaker: "Junho",
    text: "I even had to call a taxi for you."
  },
  {
    speaker: "Junseo",
    text: "Oh, is that so? Well, thanks I guess. I think I should search my bedroom a little more. I even somehow locked myself in my own room."
  },
  {
    speaker: "Junho",
    text: "Hahaha. Yeah, that sounds like Junseo to me."
  },
  {
    speaker: "Junho",
    text: "Anyways, I really have to hurry back home. Call me for karaoke or something, okay?"
  },
  {
    speaker: "Junseo",
    text: "Of course! Take care!"
  }
];

function preload() {
  mainMenuFrames[0] = loadImage("mainMenu/mainMenu1.png");
  mainMenuFrames[1] = loadImage("mainMenu/mainMenu2.png");
  bedroomFrame = loadImage("scenes/bedroom/bedroom1.png");
  bedroomOpenDrawerFrame = loadImage("scenes/bedroom/bedroomOpenDrawer.png");
  windowViewFrame = loadImage("scenes/window/windowView.png");
  shelfCloseupFrame = loadImage("scenes/shelf/shelfCloseup.png");
  familiarBoyFrame = loadImage("scenes/street/familiarBoy.png");
  tableClosedFrame = loadImage("scenes/table/tableClosed.png");
  tableLeftOpenFrame = loadImage("scenes/table/tableLeftOpen.png");
  tableRightOpenFrame = loadImage("scenes/table/tableRightOpen.png");
  tableBothOpenFrame = loadImage("scenes/table/tableBothOpen.png");
  tableRightOpenNoKeyFrame = loadImage("scenes/table/tableRightOpenNoKey.png");
  tableBothOpenNoKeyFrame = loadImage("scenes/table/tableBothOpenNoKey.png");
  menuMusic = loadSound("music/mainMenu.wav");
  storyAmbientMusic = loadSound("music/storyAmbient.wav");
  familiarBoyMusic = loadSound("music/familiarBoyStreet.wav");
  morningAmbience = loadSound("sfx/morningAmbienceSmall.wav");
  doorUnlockingSound = loadSound("sfx/doorUnlocking.flac");
  textPopUpSound = loadSound("sfx/textpopUp.wav");
  menuFont = loadFont("fonts/higher-jump.regular.ttf");
}

function setup() {
  createCanvas(windowWidth, windowHeight);
  frameRate(4);
  buildIntroTextFrames();
  buildEndTextFrame();
  gameLogo = document.getElementById("gameLogo");
  playButton = document.getElementById("playButton");
  continueButton = document.getElementById("continueButton");
  dialogueBox = document.getElementById("dialogueBox");
  dialogueName = document.getElementById("dialogueName");
  dialogueText = document.getElementById("dialogueText");
  document.body.classList.add("loaded");
  loadOptionalDoorLockedSound();
  loadOptionalKeyPickUpSound();
  loadOptionalOpenDrawerSound();
  startMenuMusic();

  if (playButton) {
    playButton.addEventListener("click", () => {
      startIntro();
    });
  }

  if (continueButton) {
    continueButton.addEventListener("click", () => {
      handleContinueButton();
    });
  }

  if (dialogueBox) {
    dialogueBox.addEventListener("click", (event) => {
      event.stopPropagation();
      if (gameState === "boyCloseup") {
        advanceBoyDialogue();
        return;
      }
      if (gameState === "finalBedroom") {
        return;
      }
      hideDialogue();
    });
  }

  lastInteractionTime = millis();
}

function draw() {
  if (gameState === "boyScene") {
    drawBoyScene();
    return;
  }

  if (gameState === "boyCloseup") {
    drawBoyCloseup();
    return;
  }

  if (gameState === "boyReturnFadeWhite") {
    drawBoyReturnFadeWhite();
    return;
  }

  if (gameState === "finalBedroom") {
    drawFinalBedroom();
    return;
  }

  if (gameState === "finalFadeWhite") {
    drawFinalFadeWhite();
    return;
  }

  if (gameState === "endScreen") {
    drawEndScreen();
    return;
  }

  if (gameState === "boyFadeWhite") {
    drawBoyFadeWhite();
    return;
  }

  if (gameState === "groceryStory") {
    drawGroceryStory();
    return;
  }

  if (gameState === "exitFadeWhite") {
    drawExitFadeWhite();
    return;
  }

  if (gameState === "windowView") {
    drawWindowView();
    return;
  }

  if (gameState === "shelfCloseup") {
    drawShelfCloseup();
    return;
  }

  if (gameState === "tableCloseup") {
    drawTableCloseup();
    return;
  }

  if (gameState === "bedroom") {
    drawBedroom();
    return;
  }

  if (gameState === "intro") {
    drawIntro();
    return;
  }

  drawMainMenu();
}

function drawMainMenu() {
  background(0);

  currentFrame = floor(millis() / 800) % 2;

  image(mainMenuFrames[currentFrame], 0, 0, width, height);

  if (playButton && currentFrame !== lastFrame) {
    playButton.classList.toggle("turned", currentFrame === 1);
    if (gameLogo) {
      gameLogo.classList.toggle("turned", currentFrame === 1);
    }
    lastFrame = currentFrame;
  }
}

function startIntro() {
  startMenuMusic();
  gameState = "intro";
  introStartedAt = millis();
  hideDialogue();

  if (playButton) {
    playButton.style.display = "none";
  }

  if (gameLogo) {
    gameLogo.style.display = "none";
  }

  if (continueButton) {
    continueButton.classList.remove("visible");
    setTimeout(() => {
      if (gameState === "intro") {
        continueButton.classList.add("visible");
      }
    }, 5000);
  }
}

function handleContinueButton() {
  if (gameState === "intro") {
    startBedroom();
    return;
  }

  if (gameState === "groceryStory") {
    advanceGroceryStory();
  }
}

function startBedroom() {
  gameState = "bedroom";
  stopMenuMusic();
  showBedroomDialogue();
  playBedroomSounds();

  if (continueButton) {
    continueButton.classList.remove("visible");
    continueButton.style.display = "none";
  }
}

function stopMenuMusic() {
  if (menuMusic.isPlaying()) {
    menuMusic.stop();
  }
}

function stopMorningAmbience() {
  if (morningAmbience.isPlaying()) {
    morningAmbience.stop();
  }
}

function startStoryAmbientMusic() {
  userStartAudio();

  if (storyAmbientMusic.isPlaying()) {
    return;
  }

  storyAmbientMusic.setVolume(0.55);
  storyAmbientMusic.loop();
}

function stopStoryAmbientMusic() {
  if (storyAmbientMusic.isPlaying()) {
    storyAmbientMusic.stop();
  }
}

function startFamiliarBoyMusic() {
  userStartAudio();

  if (familiarBoyMusic.isPlaying()) {
    return;
  }

  familiarBoyMusic.setVolume(0.65);
  familiarBoyMusic.loop();
}

function showBedroomDialogue() {
  showDialogue("Good morning, world! It feels like I slept for eternity...");
}

function showDialogue(message, speaker = "") {
  if (dialogueLocked || !dialogueBox) {
    return;
  }

  dialogueLocked = true;
  setDialogueContent(message, speaker);

  dialogueBox.classList.toggle("named", Boolean(speaker));

  if (!dialogueBox) {
    return;
  }

  dialogueBox.classList.add("visible");
  playTextPopUpSound();
}

function setDialogueContent(message, speaker = "") {
  if (dialogueText) {
    dialogueText.textContent = message;
  }

  if (dialogueName) {
    dialogueName.textContent = speaker;
    dialogueName.classList.toggle("junseo", speaker === "Junseo");
    dialogueName.classList.toggle("junho", speaker === "Junho");
  }
}

function playTextPopUpSound() {
  if (textPopUpSound.isPlaying()) {
    textPopUpSound.stop();
  }
  textPopUpSound.setVolume(0.8);
  textPopUpSound.play();
}

function hideDialogue() {
  if (!dialogueBox) {
    return;
  }

  dialogueBox.classList.remove("visible");
  dialogueBox.classList.remove("named");
  dialogueLocked = false;
  dialogueJustClosedAt = millis();
}

function playBedroomSounds() {
  userStartAudio();

  if (!morningAmbience.isPlaying()) {
    morningAmbience.setVolume(1);
    morningAmbience.loop();
  }
}

function startMenuMusic() {
  if (menuMusic.isPlaying()) {
    return;
  }

  userStartAudio();
  menuMusic.setVolume(0.5);
  menuMusic.loop();
}

function drawIntro() {
  const introFrame = floor(millis() / 800) % 2;

  background(introFrame === 0 ? 0 : 4);
  image(introTextFrames[introFrame], 0, 0, width, height);

  if (continueButton) {
    continueButton.classList.toggle("turned", introFrame === 1);
  }
}

function drawGroceryStory() {
  const storyFrame = floor(millis() / 800) % 2;
  const whiteFadeOut = groceryStoryStep === 0
    ? 1 - constrain((millis() - storyStartedAt) / 1400, 0, 1)
    : 0;

  background(storyFrame === 0 ? 0 : 4);
  image(storyTextFrames[storyFrame], 0, 0, width, height);
  drawFadeOverlay(255, whiteFadeOut);

  if (continueButton) {
    continueButton.classList.toggle("turned", storyFrame === 1);
  }
}

function drawExitFadeWhite() {
  const elapsed = millis() - transitionStartedAt;
  const fadeAmount = constrain(elapsed / 1800, 0, 1);

  background(0);
  image(getCurrentBedroomFrame(), 0, 0, width, height);
  drawFadeOverlay(255, fadeAmount);

  if (elapsed > 2600) {
    startGroceryStory();
  }
}

function drawBoyFadeWhite() {
  const elapsed = millis() - transitionStartedAt;
  const fadeInWhite = constrain(elapsed / 1200, 0, 1);
  const fadeOutWhite = elapsed < 1600 ? 1 : 1 - constrain((elapsed - 1600) / 1600, 0, 1);
  const storyFrame = floor(millis() / 800) % 2;

  if (elapsed > 1200) {
    background(255);
    image(familiarBoyFrame, 0, 0, width, height);
    drawFadeOverlay(255, fadeOutWhite);
  } else {
    background(storyFrame === 0 ? 0 : 4);
    image(storyTextFrames[storyFrame], 0, 0, width, height);
    drawFadeOverlay(255, fadeInWhite);
  }

  if (elapsed > 3300) {
    gameState = "boyScene";
    boySceneStartedAt = millis();
    startFamiliarBoyMusic();
  }
}

function drawBoyScene() {
  background(0);
  image(familiarBoyFrame, 0, 0, width, height);

  if (millis() - boySceneStartedAt > 1000) {
    startBoyCloseupDialogue();
  }
}

function startBoyCloseupDialogue() {
  gameState = "boyCloseup";
  boyDialogueIndex = 0;
  showBoyDialogueLine();
}

function drawBoyCloseup() {
  background(0);
  drawFamiliarBoyCloseup();

  const boyFrameIndex = floor(millis() / 800) % 2;
  if (dialogueBox) {
    dialogueBox.classList.toggle("turned", boyFrameIndex === 1);
  }
}

function drawFamiliarBoyCloseup() {
  // Crop the street image around Junho's head and torso.
  // Lower sourceX moves him right on screen; lower sourceY moves the crop upward.
  const sourceX = familiarBoyFrame.width * 0.37;
  const sourceY = familiarBoyFrame.height * 0.055;
  const sourceW = familiarBoyFrame.width * 0.5;
  const sourceH = familiarBoyFrame.height * 0.5;

  image(
    familiarBoyFrame,
    0,
    0,
    width,
    height,
    sourceX,
    sourceY,
    sourceW,
    sourceH
  );
}

function showBoyDialogueLine() {
  const line = boyDialogueLines[boyDialogueIndex];
  if (!line || !dialogueBox) {
    endBoyDialogue();
    return;
  }

  dialogueLocked = true;
  setDialogueContent(line.text, line.speaker);
  dialogueBox.classList.add("named", "visible");
  nextBoyDialogueAllowedAt = millis() + 2000;
  playTextPopUpSound();
}

function advanceBoyDialogue() {
  if (gameState !== "boyCloseup") {
    return;
  }

  if (millis() < nextBoyDialogueAllowedAt) {
    return;
  }

  boyDialogueIndex += 1;
  if (boyDialogueIndex >= boyDialogueLines.length) {
    endBoyDialogue();
    return;
  }

  showBoyDialogueLine();
}

function endBoyDialogue() {
  hideDialogue();
  stopFamiliarBoyMusic();
  gameState = "boyReturnFadeWhite";
  boyReturnFadeStartedAt = millis();
}

function stopFamiliarBoyMusic() {
  if (familiarBoyMusic.isPlaying()) {
    familiarBoyMusic.stop();
  }
}

function drawBoyReturnFadeWhite() {
  const elapsed = millis() - boyReturnFadeStartedAt;
  const fadeInWhite = constrain(elapsed / 1200, 0, 1);
  const fadeOutWhite = elapsed < 1600 ? 1 : 1 - constrain((elapsed - 1600) / 1600, 0, 1);

  if (elapsed > 1200) {
    background(0);
    image(bedroomFrame, 0, 0, width, height);
    drawFadeOverlay(255, fadeOutWhite);
  } else {
    background(0);
    drawFamiliarBoyCloseup();
    drawFadeOverlay(255, fadeInWhite);
  }

  if (elapsed > 3300) {
    leftDrawerOpen = false;
    rightDrawerOpen = false;
    startFinalBedroom();
  }
}

function startFinalBedroom() {
  gameState = "finalBedroom";
  finalBedroomStartedAt = millis();
  playBedroomSounds();
  showDialogue("I feel dizzy...");
}

function drawFinalBedroom() {
  const bedroomFrameIndex = floor(millis() / 800) % 2;
  const elapsed = millis() - finalBedroomStartedAt;

  background(0);
  image(bedroomFrame, 0, 0, width, height);

  if (dialogueBox) {
    dialogueBox.classList.toggle("turned", bedroomFrameIndex === 1);
  }

  if (elapsed > 3600) {
    hideDialogue();
    stopMorningAmbience();
    gameState = "finalFadeWhite";
    finalFadeStartedAt = millis();
  }
}

function drawFinalFadeWhite() {
  const elapsed = millis() - finalFadeStartedAt;
  const fadeAmount = constrain(elapsed / 1800, 0, 1);

  background(0);
  image(bedroomFrame, 0, 0, width, height);
  drawFadeOverlay(255, fadeAmount);

  if (elapsed > 2400) {
    gameState = "endScreen";
  }
}

function drawEndScreen() {
  background(0);
  image(endTextFrame, 0, 0, width, height);
}

function drawFadeOverlay(colorValue, amount) {
  push();
  noStroke();
  fill(colorValue, 255 * amount);
  rect(0, 0, width, height);
  pop();
}

function drawBedroom() {
  const bedroomFrameIndex = floor(millis() / 800) % 2;

  background(0);
  image(getCurrentBedroomFrame(), 0, 0, width, height);
  checkDoorUnlockMonologue();

  if (dialogueBox) {
    dialogueBox.classList.toggle("turned", bedroomFrameIndex === 1);
  }

  checkIdleMonologue();
}

function getCurrentBedroomFrame() {
  if (leftDrawerOpen || rightDrawerOpen) {
    return bedroomOpenDrawerFrame;
  }

  return bedroomFrame;
}

function drawWindowView() {
  const windowFrameIndex = floor(millis() / 800) % 2;

  background(0);
  image(windowViewFrame, 0, 0, width, height);

  if (dialogueBox) {
    dialogueBox.classList.toggle("turned", windowFrameIndex === 1);
  }
}

function drawShelfCloseup() {
  const shelfFrameIndex = floor(millis() / 800) % 2;

  background(0);
  image(shelfCloseupFrame, 0, 0, width, height);

  if (dialogueBox) {
    dialogueBox.classList.toggle("turned", shelfFrameIndex === 1);
  }
}

function drawTableCloseup() {
  const tableFrameIndex = floor(millis() / 800) % 2;

  background(0);

  let currentTableFrame = tableClosedFrame;

  if (leftDrawerOpen && rightDrawerOpen) {
    currentTableFrame = keyPickedUp ? tableBothOpenNoKeyFrame : tableBothOpenFrame;
  } else if (rightDrawerOpen) {
    currentTableFrame = keyPickedUp ? tableRightOpenNoKeyFrame : tableRightOpenFrame;
  } else if (leftDrawerOpen) {
    currentTableFrame = tableLeftOpenFrame;
  }

  image(currentTableFrame, 0, 0, width, height);

  if (dialogueBox) {
    dialogueBox.classList.toggle("turned", tableFrameIndex === 1);
  }
}

function checkIdleMonologue() {
  if (gameState !== "bedroom") return;
  if (dialogueLocked) return;
  if (idleMonologueShown) return;

  if (millis() - lastInteractionTime > 20000) {
    idleMonologueShown = true;
    showDialogue("I wonder where I left my soju...");
  }
}

function mousePressed() {
  if (isInputLocked()) {
    return;
  }

  if (
    gameState === "finalBedroom" ||
    gameState === "finalFadeWhite" ||
    gameState === "endScreen"
  ) {
    return;
  }

  if (millis() - dialogueJustClosedAt < 250) {
    return;
  }

  lastInteractionTime = millis();
  idleMonologueShown = false;

  if (gameState === "boyCloseup") {
    advanceBoyDialogue();
    return;
  }

  if (gameState === "shelfCloseup" && isBottomReturnClicked()) {
    gameState = "bedroom";
    return;
  }

  if (gameState === "shelfCloseup" && isShelfPictureClicked()) {
    showDialogue("My middle school days... I still remember how the teacher got mad at me for accidentally breaking the door handle. The good old days...");
    return;
  }

  if (gameState === "tableCloseup" && isBottomReturnClicked()) {
    gameState = "bedroom";
    return;
  }

  if (gameState === "tableCloseup" && isTableKeyClicked()) {
    pickUpKey();
    return;
  }

  if (gameState === "tableCloseup" && isTableLeftDrawerClicked()) {
    if (!leftDrawerOpen) {
      playOpenDrawerSound();
      leftDrawerOpen = true;
    }
    return;
  }

  if (gameState === "tableCloseup" && isTableRightDrawerClicked()) {
    if (!rightDrawerOpen) {
      playOpenDrawerSound();
      rightDrawerOpen = true;
    }
    return;
  }

  if (gameState === "windowView" && isWindowCloudClicked()) {
    showDialogue("Today is also a sunny day. I wonder how my friends are doing...");
    return;
  }

  if (gameState === "windowView" && isBottomReturnClicked()) {
    gameState = "bedroom";
    return;
  }

  if (gameState === "bedroom" && isBedroomShelfClicked()) {
    gameState = "shelfCloseup";
    hideDialogue();
    return;
  }

  if (gameState === "bedroom" && isBedroomTableClicked()) {
    gameState = "tableCloseup";
    hideDialogue();
    return;
  }

  if (gameState === "bedroom" && isBedroomDoorClicked()) {
    tryBedroomDoor();
    return;
  }

  if (gameState === "bedroom" && isBedroomWindowClicked()) {
    gameState = "windowView";

    hideDialogue();
  }
}

function tryBedroomDoor() {
  if (!hasKey) {
    playDoorLockedSound();
    showDialogue("Locked? When did I lock the door?");
    return;
  }

  if (!doorLeaveMonologueShown) {
    startDoorUnlockMonologue();
    return;
  }

  startExitTransition();
}

function startDoorUnlockMonologue() {
  hideDialogue();
  playDoorUnlockingSound();
  inputLockedUntil = millis() + getDoorUnlockingDuration();
  doorUnlockMonologuePending = true;
}

function checkDoorUnlockMonologue() {
  if (!doorUnlockMonologuePending || isInputLocked()) {
    return;
  }

  doorUnlockMonologuePending = false;
  doorLeaveMonologueShown = true;
  showDialogue("The key fits. I can finally leave.");
}

function pickUpKey() {
  if (keyPickedUp || !rightDrawerOpen) {
    return;
  }

  playKeyPickUpSound();
  keyPickedUp = true;
  hasKey = true;
}

function startExitTransition() {
  hideDialogue();
  hideContinueButton();
  stopMorningAmbience();
  gameState = "exitFadeWhite";
  transitionStartedAt = millis();
}

function startGroceryStory() {
  gameState = "groceryStory";
  groceryStoryStep = 0;
  storyStartedAt = millis();
  startStoryAmbientMusic();
  buildStoryTextFrames("I went to buy groceries.\nThe store wasn't too far, 10 minutes away from my house.");
  showContinueButtonAfterDelay(5000);
}

function advanceGroceryStory() {
  if (groceryStoryStep === 0) {
    groceryStoryStep = 1;
    storyStartedAt = millis();
    hideContinueButton();
    buildStoryTextFrames("On my way to the store,\nI ran into a familiar face...");
    showContinueButtonAfterDelay(5000);
    return;
  }

  startBoySceneTransition();
}

function startBoySceneTransition() {
  hideContinueButton();
  stopStoryAmbientMusic();
  gameState = "boyFadeWhite";
  transitionStartedAt = millis();
}

function showContinueButtonAfterDelay(delayMs) {
  hideContinueButton();

  setTimeout(() => {
    if (gameState === "groceryStory" && continueButton) {
      continueButton.classList.add("visible");
      continueButton.style.display = "";
    }
  }, delayMs);
}

function hideContinueButton() {
  if (!continueButton) {
    return;
  }

  continueButton.classList.remove("visible");
  continueButton.style.display = "none";
}

function isInputLocked() {
  return millis() < inputLockedUntil;
}

function playDoorLockedSound() {
  if (!doorLockedSound) {
    return;
  }

  if (doorLockedSound.isPlaying()) {
    doorLockedSound.stop();
  }

  doorLockedSound.setVolume(0.85);
  doorLockedSound.play();
}

function playKeyPickUpSound() {
  if (!keyPickUpSound) {
    return;
  }

  if (keyPickUpSound.isPlaying()) {
    keyPickUpSound.stop();
  }

  keyPickUpSound.setVolume(0.8);
  keyPickUpSound.play();
}

function playDoorUnlockingSound() {
  userStartAudio();

  if (!doorUnlockingSound) {
    return;
  }

  if (doorUnlockingSound.isPlaying()) {
    doorUnlockingSound.stop();
  }

  doorUnlockingSound.setVolume(0.9);
  doorUnlockingSound.play();
}

function getDoorUnlockingDuration() {
  if (!doorUnlockingSound || !doorUnlockingSound.duration) {
    return 1800;
  }

  const soundDuration = doorUnlockingSound.duration();
  return Number.isFinite(soundDuration) && soundDuration > 0
    ? soundDuration * 1000
    : 1800;
}

function playOpenDrawerSound() {
  if (!openDrawerSound) {
    return;
  }

  if (openDrawerSound.isPlaying()) {
    openDrawerSound.stop();
  }

  openDrawerSound.setVolume(0.75);
  openDrawerSound.play();
}

function loadOptionalDoorLockedSound() {
  doorLockedSound = loadSound(
    "sfx/doorLocked.wav",
    () => {},
    () => {
      doorLockedSound = null;
    }
  );
}

function loadOptionalKeyPickUpSound() {
  keyPickUpSound = loadSound(
    "sfx/keyPickUp.wav",
    () => {},
    () => {
      keyPickUpSound = null;
    }
  );
}

function loadOptionalOpenDrawerSound() {
  openDrawerSound = loadSound(
    "sfx/openDrawer.wav",
    () => {},
    () => {
      openDrawerSound = null;
    }
  );
}

function isBedroomWindowClicked() {
  return (
    mouseX > width * 0.36 &&
    mouseX < width * 0.62 &&
    mouseY > height * 0.1 &&
    mouseY < height * 0.5
  );
}

function isBedroomDoorClicked() {
  return (
    !dialogueLocked &&
    mouseX > width * 0 &&
    mouseX < width * 0.14 &&
    mouseY > height * 0.08 &&
    mouseY < height * 0.73
  );
}

function isBedroomShelfClicked() {
  return (
    !dialogueLocked &&
    mouseX > width * 0.65 &&
    mouseX < width * 1 &&
    mouseY > height * 0.25 &&
    mouseY < height * 0.75
  );
}

function isBedroomTableClicked() {
  return (
    !dialogueLocked &&
    mouseX > width * 0.2 &&
    mouseX < width * 0.5 &&
    mouseY > height * 0.5 &&
    mouseY < height * 0.85
  );
}

function isBottomReturnClicked() {
  return mouseY > height * 0.82;
}

function isWindowCloudClicked() {
  return (
    !dialogueLocked &&
    mouseX > width * 0.12 &&
    mouseX < width * 0.9 &&
    mouseY > height * 0.02 &&
    mouseY < height * 0.32
  );
}

function isShelfPictureClicked() {
  return (
    !dialogueLocked &&
    mouseX > width * 0.27 &&
    mouseX < width * 0.45 &&
    mouseY > height * 0.43 &&
    mouseY < height * 0.76
  );
}

function isTableLeftDrawerClicked() {
  return (
    !dialogueLocked &&
    mouseX > width * 0.15 &&
    mouseX < width * 0.45 &&
    mouseY > height * 0.52 &&
    mouseY < height * 0.68
  );
}

function isTableRightDrawerClicked() {
  return (
    !dialogueLocked &&
    mouseX > width * 0.55 &&
    mouseX < width * 0.85 &&
    mouseY > height * 0.52 &&
    mouseY < height * 0.68
  );
}

function isTableKeyClicked() {
  return (
    !dialogueLocked &&
    rightDrawerOpen &&
    !keyPickedUp &&
    mouseX > width * 0.58 &&
    mouseX < width * 0.86 &&
    mouseY > height * 0.48 &&
    mouseY < height * 0.68
  );
}

function buildIntroTextFrames() {
  introTextFrames = [createIntroTextFrame(0), createIntroTextFrame(1)];
}

function buildEndTextFrame() {
  endTextFrame = createEndTextFrame();
}

function buildStoryTextFrames(message) {
  storyTextFrames = [createStoryTextFrame(message, 0), createStoryTextFrame(message, 1)];
}

function createIntroTextFrame(introFrame) {
  const layer = createGraphics(windowWidth, windowHeight);
  const textRotation = introFrame === 0 ? -0.35 : 0.28;

  layer.clear();
  drawIntroSpecks(layer, introFrame);
  layer.textFont(menuFont);
  layer.textAlign(CENTER, CENTER);
  layer.textSize(min(layer.width * 0.031, 42));
  layer.textLeading(min(layer.width * 0.072, 92));
  layer.fill(245);
  layer.noStroke();

  const message = "Its a whole new day..\nI remember leaving my soju somewhere...";
  layer.translate(layer.width * 0.5, layer.height * 0.44);
  layer.rotate(radians(textRotation));
  layer.text(message, -layer.width * 0.44, -layer.height * 0.2, layer.width * 0.88, layer.height * 0.4);

  return layer;
}

function createStoryTextFrame(message, storyFrame) {
  const layer = createGraphics(windowWidth, windowHeight);
  const textRotation = storyFrame === 0 ? -0.24 : 0.2;

  layer.clear();
  drawIntroSpecks(layer, storyFrame);
  layer.textFont(menuFont);
  layer.textAlign(CENTER, CENTER);
  layer.textSize(min(layer.width * 0.028, 38));
  layer.textLeading(min(layer.width * 0.062, 82));
  layer.fill(245);
  layer.noStroke();

  layer.translate(layer.width * 0.5, layer.height * 0.44);
  layer.rotate(radians(textRotation));
  layer.text(message, -layer.width * 0.42, -layer.height * 0.22, layer.width * 0.84, layer.height * 0.44);

  return layer;
}

function createEndTextFrame() {
  const layer = createGraphics(windowWidth, windowHeight);

  layer.clear();
  drawIntroSpecks(layer, 1);
  layer.textFont(menuFont);
  layer.textAlign(CENTER, CENTER);
  layer.textSize(min(layer.width * 0.026, 36));
  layer.textLeading(min(layer.width * 0.052, 70));
  layer.fill(245);
  layer.noStroke();

  const message = "this is the end of where's my soju demo.\nThank you for playing!";
  layer.text(message, layer.width * 0.12, layer.height * 0.32, layer.width * 0.76, layer.height * 0.36);

  return layer;
}

function drawIntroSpecks(layer, introFrame) {
  layer.noStroke();

  const specks = introFrame === 0 ? 140 : 180;

  for (let i = 0; i < specks; i += 1) {
    layer.fill(255, random(150, 230));
    layer.rect(
      random(layer.width),
      random(layer.height),
      random(3, 7),
      random(3, 7)
    );
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  buildIntroTextFrames();
  buildEndTextFrame();

  if (gameState === "groceryStory" || gameState === "boyFadeWhite") {
    const storyMessage = groceryStoryStep === 0
      ? "I went to buy groceries.\nThe store wasn't too far, 10 minutes away from my house."
      : "On my way to the store,\nI ran into a familiar face...";

    buildStoryTextFrames(storyMessage);
  }
}
