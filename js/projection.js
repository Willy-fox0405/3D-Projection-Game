function getCenteredPoint(point) {
    return {
        x: point.x - sceneCenter.x,
        y: point.y - sceneCenter.y,
        z: point.z - sceneCenter.z
    };
}

function getClosestFaceNormal() {
    const ax = Math.abs(nx);
    const ay = Math.abs(ny);
    const az = Math.abs(nz);
    // X 方向最大
    if (ax >= ay && ax >= az) {

        return {
            x: nx >= 0 ? 1 : -1,
            y: 0,
            z: 0
        };

    }
    // Y 方向最大
    if (ay >= ax && ay >= az) {

        return {
            x: 0,
            y: ny >= 0 ? 1 : -1,
            z: 0
        };
    }
    // Z 方向最大
    return {
        x: 0,
        y: 0,
        z: nz >= 0 ? 1 : -1
    };
}

function getDirectionPerpendicularToZ() {
    const normal = getClosestFaceNormal();
    return {
        x: normal.y,
        y: -normal.x,
        z: 0
    };
}

function projectToPlane(point) {
    const centeredPoint = getCenteredPoint(point);
    const x = centeredPoint.x;
    const y = centeredPoint.y;
    const z = centeredPoint.z;
    // P · N
    const dot =
        x * nx +
        y * ny +
        z * nz;
    // N · N
    const normalLengthSquared =
        nx * nx +
        ny * ny +
        nz * nz;
    // 投影到平面後的 3D 座標
    return {
        x: x - (dot / normalLengthSquared) * nx,
        y: y - (dot / normalLengthSquared) * ny,
        z: z - (dot / normalLengthSquared) * nz
    };
}

function pointToPlaneDistance(point) {
    // 與 projectToPlane 相同：投影平面通過圖形中心。
    const centeredPoint = getCenteredPoint(point);
    const numerator =
        Math.abs(
            nx * centeredPoint.x +
            ny * centeredPoint.y +
            nz * centeredPoint.z
        );
    const denominator =
        Math.sqrt(
            nx * nx +
            ny * ny +
            nz * nz
        );
    return numerator / denominator;
}

function planeTo2D(point) {
    const x = point.x;
    const y = point.y;
    const z = point.z;
    // =========================
    // 平面的法向量
    // =========================
    const length =
        Math.sqrt(
            nx * nx +
            ny * ny +
            nz * nz
        );
    // =========================
    // 第一個平面方向
    // =========================
    let ux = ny;
    let uy = -nx;
    let uz = 0;
    const uLength =
        Math.sqrt(
            ux * ux +
            uy * uy +
            uz * uz
        );
    ux /= uLength;
    uy /= uLength;
    uz /= uLength;
    // =========================
    // 第二個平面方向
    // N × U
    // =========================
    let vx =
        ny * uz -
        nz * uy;
    let vy =
        nz * ux -
        nx * uz;
    let vz =
        nx * uy -
        ny * ux;
    const vLength =
        Math.sqrt(
            vx * vx +
            vy * vy +
            vz * vz
        );
    vx /= vLength;
    vy /= vLength;
    vz /= vLength;
    // =========================
    // 3D → 平面上的 2D
    // =========================
    const u =
        x * ux +
        y * uy +
        z * uz;
    const v =
        x * vx +
        y * vy +
        z * vz;
    return {
        x: u,
        y: v
    };
}

function getPointRadius(point3D) {//!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
    // ------------------------------------------
    // 原始 3D 座標
    // ------------------------------------------
    const centeredPoint = getCenteredPoint(point3D);
    const x = centeredPoint.x;
    const y = centeredPoint.y;
    const z = centeredPoint.z;
    // ------------------------------------------
    // 計算「投影前」點到
    // x + y + z = 0 平面的距離
    // ------------------------------------------
    const distance =
        Math.abs(
            nx * x +
            ny * y +
            nz * z
        )
        /
        Math.sqrt(
            nx * nx +
            ny * ny +
            nz * nz
        );
    // ------------------------------------------
    // 最大、最小點大小
    // ------------------------------------------
    const maxRadius = 5;
    const minRadius = 5;
    // ------------------------------------------
    // XYZ 滑桿範圍是 -500 ~ 500
    //
    // 最大可能的 |x+y+z|
    // = |500+500+500|
    // = 1500
    //
    // 所以最大距離：
    //
    // 1500 / √3 ≈ 866.025
    // ------------------------------------------
    const maxDistance =
        1650 /
        Math.sqrt(
            nx * nx +
            ny * ny +
            nz * nz
        );
    // ------------------------------------------
    // 把距離 0 ~ maxDistance
    // 線性轉換成
    //
    // 半徑 maxRadius ~ minRadius
    // ------------------------------------------
    let radius =
        maxRadius -
        (distance / maxDistance) *
        (maxRadius - minRadius);
    // ------------------------------------------
    // 防止超過最大、最小範圍
    // ------------------------------------------
    radius =
        Math.max(
            minRadius,
            Math.min(maxRadius, radius)
        );
    return radius;
}

function convertPoint(point3D) {
    const projected3D =
        projectToPlane(point3D);
    const point2D =
        planeTo2D(projected3D);
    return {
        projected3D: projected3D,
        point2D: point2D
    };
}

