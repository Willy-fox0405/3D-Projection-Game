function updateContinueButton() {
    if (currentLevel < 5) {
        continueButton.style.display = "block";
    } else {
        continueButton.style.display = "none";
    }
}
const continueButton = document.getElementById("continueButton");
continueButton.addEventListener("click", () => {
    sound('click');
    gameClear = true;
});

function handleGameClear() {
    if (!gameClear) {
        return;
    }
    gameClear = false;
    if (currentLevel != 4) {
        levelcall(currentLevel + 1);
    } else {
        tutorialScreen.style.display = "block";
        gameScreen.style.display = "none";
    }
}

function hurt(hitMonster) {
    if (hurtCooldown) {
        return;
    }
    horizontalMoving = false;
    horizontalMoveDirection = 0;
    verticalVelocity = 0;
    health -= 1;
    const angle = Math.random() * Math.PI * 2;
    verticalVelocity = 350;
    knockbackVelocityX = Math.cos(angle) * 250;
    knockbackVelocityY = Math.sin(angle) * 250;
    canControlPlayer = false;
    hurtControlLockTime = 3;
    hurtCooldown = true;
    hurtCooldownTime = 0;
}

function gameLoop(timestamp) {
    if (lastTimestamp === null) {
        lastTimestamp = timestamp;
    }
    deltaTime = (timestamp - lastTimestamp) / 1000;
    lastTimestamp = timestamp;
    if (!canControlPlayer) {
        hurtControlLockTime -= deltaTime;
        if (hurtControlLockTime <= 0) {
            hurtControlLockTime = 0;
            canControlPlayer = true;
        }
    }
    if (canControlPlayer && horizontalMoving) {
        moveHorizontal();
    }
    if (isCollidingWithMonster(movingPoint3D) && !diveAttackReady) {
        resetPlayerPosition();
    }
    if (diveAttackReady) {
        const hitMonster = findMonsterContainingPoint(movingPoint3D);
        if (hitMonster !== null) {
            const index = monster.indexOf(hitMonster.name);
            if (index !== -1) {
                elidffectime=10;
                sound('eliminate');
                monster.splice(index, 1);
            }
        }
    }
    if (sHolding && isJumping) {
        sHoldTime += deltaTime;
        if (sHoldTime >= 0.05) {
            diveAttackReady = true;
        }
    }
    if (diveAttackReady) {
        diveAttackPauseTime += deltaTime;

        if (diveAttackPauseTime < 0.3) {
            verticalVelocity = 0;
        }else if (diveAttackPauseTime - deltaTime < 0.3) {
            verticalVelocity = diveVelocity;
        }
    }
    if (soundcd>0){
        soundcd-=1;
    }
    if (elidffectime>0){
        elidffectime-=1;
    }
    if (impactime>0){
        impactime-=1;
    }
    if (rotatime>0){
        rotatime-=1;
    }
    if (circleffectime>0){
        circleffectime-=1;
    }
    if (bridgtime>0){
        bridgtime-=1;
    }
    if (newleveltime>0){
        newleveltime-=1;
    }
    // 更新重力與跳躍
    if (!diveAttackReady || diveAttackPauseTime >= 0.3) {
        updateGravity();
    }
    keepPlayerInsideWorld();
    handleGameClear();
    recordPlayerTrail();
    draw();
    requestAnimationFrame(gameLoop);
}
requestAnimationFrame(gameLoop);


// =========================
// 首頁 → 正式遊戲
// =========================

const homeScreen = document.getElementById("homeScreen");
const gameScreen = document.getElementById("gameScreen");
const startButton = document.getElementById("startButton");
const instructionArea = document.querySelector(".instructionArea");

startButton.addEventListener("click", () => {
    sound('click');
    initAudio();
    levelcall(5);
    homeScreen.style.display = "none";
    gameScreen.style.display = "block";
    instructionArea.style.display = "flex";
});

// =========================
// 首頁 → 操作教學
// =========================
const tutorialScreen =document.getElementById("tutorialScreen");
const tutorialButton =document.getElementById("tutorialButton");
const tutorialBackButton =document.getElementById("tutorialBackButton");
tutorialButton.addEventListener("click", () => {
    sound('click');
    initAudio();
    levelcall(1);
    homeScreen.style.display = "none";
    gameScreen.style.display = "block";
});
tutorialBackButton.addEventListener("click", () => {
    sound('click');
    tutorialScreen.style.display = "none";
    homeScreen.style.display = "flex";
});