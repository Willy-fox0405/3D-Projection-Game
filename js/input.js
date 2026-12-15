document.addEventListener("keydown", (event) => {
    const key = event.key.toLowerCase();
    // 只接受 E 或 Q
    if (key !== "e" && key !== "q" || event.repeat) {
        return;
    }
    // 如果正在旋轉，就不要再次啟動
    if (isRotating) {
        return;
    }
    rotatime=30;
    rotapoints = [];
    sound('rotate');
    impactime=0;
    // 記錄旋轉開始時的 nx、ny
    rotationStartNx = nx;
    rotationStartNy = ny;
    // E 正方向，Q 反方向
    rotationDirection = key === "e" ? -1 : 1;
    // 開始時間
    rotationStartAngle = performance.now();
    // 開始旋轉
    isRotating = true;
    requestAnimationFrame(rotatePlaneSmoothly);
});

document.addEventListener("keydown", (event) => {
    if (!canControlPlayer) {
        return;
    }
    const key = event.key.toLowerCase();
    if (key !== "a" && key !== "d") {
        return;
    }
    // A = 往螢幕左邊
    // D = 往螢幕右邊
    horizontalMoveDirection = key === "a" ? -1 : 1;
    // 避免 keydown 重複啟動
    if (horizontalMoving) {
        return;
    }
    horizontalMoving = true;
    moveHorizontal();
});

document.addEventListener("keyup", (event) => {
    if (!canControlPlayer) {
        return;
    }
    const key = event.key.toLowerCase();
    if (key !== "a" && key !== "d") {
        return;
    }
    horizontalMoving = false;
    horizontalMoveDirection = 0;
});

document.addEventListener("keydown", (event) => {
    if (!canControlPlayer) {
        return;
    }
    const key = event.key.toLowerCase();
    if (key !== "s" || event.repeat) {
        return;
    }
    // 只有正在跳躍時，S 才開始計時
    if (!isJumping) {
        return;
    }
    sHolding = true;
    sHoldTime = 0;
});

document.addEventListener("keyup", (event) => {
    if (!canControlPlayer) {
        return;
    }
    const key = event.key.toLowerCase();
    if (key !== "s") {
        return;
    }
    sHolding = false;
    sHoldTime = 0;
});


let someShard="q1";
document.addEventListener("keydown", (event) => {
    const key = event.key.toLowerCase();
    if (key !== "r" || event.repeat) {
        return;
    }
    // =========================
    // 水晶收集
    // =========================
    const shardCube = findShardContainingPoint(movingPoint3D);
    if (shardCube !== null) {
        const index = Shard.indexOf(shardCube.name);
        if (index !== -1) {
            sound('collect');
            circleffectime=50;
            someShard=Shard[index];
            Shard.splice(index, 1);
            shardCount++;
        }
    }
    // =========================
    // 終點判定
    // =========================
    if (shardCount === 2) {
        const goalCube = findGoalContainingPoint(movingPoint3D);
        if (goalCube !== null) {
            sound('victory');
            gameClear = true;
        }
    }
    // =========================
    // Bridge 控制
    // =========================
    const controlCube = findControlContainingPoint(movingPoint3D);
    if (controlCube === null) {
        return;
    }
    sound('bridge');
    const bridgeIsSolid = solidblock.includes(bridge[0]);
    if (bridgeIsSolid) {
        for (const bridgeName of bridge) {
            const index = solidblock.indexOf(bridgeName);
            if (index !== -1) {
                bridgtime=20;
                solidblock.splice(index, 1);
            }
        }
    } else {
        for (const bridgeName of bridge) {
            if (!solidblock.includes(bridgeName)) {
                bridgtime=20;
                solidblock.push(bridgeName);
            }
        }
    }
});