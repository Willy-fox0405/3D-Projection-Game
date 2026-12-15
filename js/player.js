function moveHorizontal() {
    if (!horizontalMoving) {
        return;
    }
    const direction = getDirectionPerpendicularToZ();
    // 這一幀實際移動的距離
    const moveDistance = horizontalSpeed * deltaTime;
    const nextPosition = {
        x: movingPoint3D.x + direction.x * horizontalMoveDirection * moveDistance,
        y: movingPoint3D.y + direction.y * horizontalMoveDirection * moveDistance,
        z: movingPoint3D.z + direction.z * horizontalMoveDirection * moveDistance
    };
    if (!isCollidingWithSolidBlock(nextPosition)) {
        movingPoint3D.x += direction.x * horizontalMoveDirection * moveDistance;
        movingPoint3D.y += direction.y * horizontalMoveDirection * moveDistance;
        movingPoint3D.z += direction.z * horizontalMoveDirection * moveDistance;
    }
    // 後面的限制、滑桿、數值、綠球、Cube 更新都保留
    movingPoint3D.x = Math.max(
        1,
        Math.min(499, movingPoint3D.x)
    );
    movingPoint3D.y = Math.max(
        1,
        Math.min(499, movingPoint3D.y)
    );
    updateHighlightedCube();
}

function updateKnockback() {
    if (knockbackVelocityX === 0 && knockbackVelocityY === 0) {
        return;
    }
    movingPoint3D.x += knockbackVelocityX * deltaTime;
    movingPoint3D.y += knockbackVelocityY * deltaTime;

    if (Math.abs(knockbackVelocityX) < 1) {
        knockbackVelocityX = 0;
    }

    if (Math.abs(knockbackVelocityY) < 1) {
        knockbackVelocityY = 0;
    }
    if (verticalVelocity === 0) {
        knockbackVelocityX = 0;
        knockbackVelocityY = 0;
    }
}

function updateGravity() {
    verticalVelocity += gravity * deltaTime;
    // 預測下一個 Z
    const nextZ = movingPoint3D.z + verticalVelocity * deltaTime;
    // 判斷下一次 Z 位移是否超過 10
    if (Math.abs(nextZ - movingPoint3D.z) > 5) {
        isJumping = true;
    }
    // 預測下一個位置
    const nextPosition = {
        x: movingPoint3D.x,
        y: movingPoint3D.y,
        z: nextZ
    };
    // 如果沒有撞到實體方塊，才真的移動
    if (!isCollidingWithSolidBlock(nextPosition)) {
        movingPoint3D.z = nextZ;
    } else {
        // 撞到實體方塊
        if (verticalVelocity > 0) {
            // 往上跳撞到方塊底部
            verticalVelocity = 0;
        } else {
            // 往下掉撞到方塊頂部
            verticalVelocity = 0;
            isJumping = false;
            diveAttackReady = false;
            diveAttackPauseTime = 0;
        }
    }
    // 地面高度
    const groundZ = 1;
    // 如果碰到真正的地面
    if (movingPoint3D.z <= groundZ) {
        movingPoint3D.z = groundZ;
        verticalVelocity = 0;
        isJumping = false;
        diveAttackReady = false;
        diveAttackPauseTime = 0;
    }
    // 更新所在 Cube
    updateHighlightedCube();
}

document.addEventListener("keydown", (event) => {
    if (!canControlPlayer) {
        return;
    }
    const key = event.key.toLowerCase();
    if (key !== "w" || event.repeat) {
        return;
    }
    // 如果已經在空中，就不能再次跳
    if (isJumping) {
        return;
    }
    // 給予向上的初速度
    sound('jump')
    verticalVelocity = jumpVelocity;
    isJumping = true;
});

function keepPlayerInsideWorld() {
    movingPoint3D.x = Math.max(
        1,
        Math.min(499, movingPoint3D.x)
    );
    movingPoint3D.y = Math.max(
        1,
        Math.min(499, movingPoint3D.y)
    );
}

function resetPlayerPosition() {
    health -= 1;
    sound('hurt');
    movingPoint3D.x = startPosition.x;
    movingPoint3D.y = startPosition.y;
    movingPoint3D.z = startPosition.z;
    canControlPlayer = false;
    hurtControlLockTime = 1;
    horizontalMoving = false;
    horizontalMoveDirection = 0;
}