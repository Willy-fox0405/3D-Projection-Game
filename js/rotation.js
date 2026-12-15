let isRotating = false;
let rotationAngle = 0;
let rotationStartNx = 0;
let rotationStartNy = 0;
let rotationStartAngle = 0;
let rotationDirection = 1;
const rotationDuration = 500; // 旋轉 0.5 秒

function rotatePlaneSmoothly(timestamp) {
    if (!isRotating) {
        return;
    }
    const elapsed = timestamp - rotationStartAngle;
    let progress = elapsed / rotationDuration;
    // 限制在 0 ~ 1
    progress = Math.min(progress, 1);
    // 平滑效果
    const smoothProgress =
        progress * progress * (3 - 2 * progress);
    const angle = rotationDirection * smoothProgress * Math.PI / 2;
    // 原本的 nx、ny
    const startNx = rotationStartNx;
    const startNy = rotationStartNy;
    // 旋轉
    nx =
        startNx * Math.cos(angle) +
        startNy * Math.sin(angle);
    ny =
        -startNx * Math.sin(angle) +
        startNy * Math.cos(angle);
    // 重新畫圖
    draw();
    // 如果還沒完成
    if (progress < 1) {
        requestAnimationFrame(
            rotatePlaneSmoothly
        );
    } else {
        // 動畫完成
        isRotating = false;
        // 確保最後值完全正確
        const finalNx =
            rotationDirection === 1
                ? rotationStartNy
                : -rotationStartNy;
        const finalNy =
            rotationDirection === 1
                ? -rotationStartNx
                : rotationStartNx;
        nx = finalNx;
        ny = finalNy;
        draw();
    }
}