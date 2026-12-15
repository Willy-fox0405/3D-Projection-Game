function isNearPlayerCube(cube) {
    const playerCube = findCubeContainingPoint(movingPoint3D);
    if (!playerCube) return false;
    const size = playerCube.size;
    const dx = Math.abs(cube.x - playerCube.x) / size;
    const dy = Math.abs(cube.y - playerCube.y) / size;
    const dz = Math.abs(cube.z - playerCube.z) / size;
    return dx <= 1 && dy <= 1 && dz <= 1;
}

function drawCube(cube) {
    const nearPlayer = isNearPlayerCube(cube);
    const alphaMultiplier = nearPlayer ? 1 : 0.3;
    for (const faceName in cube.faces) {
        const face = cube.faces[faceName];
        if (cube.highlighted) {
            ctx.fillStyle = "rgba(100, 100, 100,0.3)";
        } else if (Control.includes(cube.name)) {
            ctx.fillStyle = `rgba(175, 255, 47, ${0.8 * alphaMultiplier})`;
        } else if (bridge.includes(cube.name)) {
            if (solidblock.includes(cube.name)) {
                ctx.fillStyle = `rgba(0, 150, 40, ${0.65 * alphaMultiplier})`;
            } else {
                ctx.fillStyle = `rgba(144, 238, 144, ${0.45 * alphaMultiplier})`;
            }
        } else if (solidblock.includes(cube.name)) {
            ctx.fillStyle = `rgba(139, 69, 19, ${0.45 * alphaMultiplier})`;
        } else if (monster.includes(cube.name)) {
            ctx.fillStyle = `rgba(255, 0, 0, ${0.45 * alphaMultiplier})`;
        } else if (goal.includes(cube.name)) {
            if (shardCount === 2) {
                ctx.fillStyle = `rgba(0, 70, 180, ${0.85 * alphaMultiplier})`;
            } else {
                ctx.fillStyle = `rgba(130, 200, 200, ${0.85 * alphaMultiplier})`;
            }
        } else {
            ctx.fillStyle = "rgba(100, 100, 100, 0)";
        }
        ctx.beginPath();
        const p0 = convertPoint(face.points[0]);
        const p1 = convertPoint(face.points[1]);
        const p2 = convertPoint(face.points[2]);
        const p3 = convertPoint(face.points[3]);
        ctx.moveTo(p0.point2D.x, p0.point2D.y);
        ctx.lineTo(p1.point2D.x, p1.point2D.y);
        ctx.lineTo(p2.point2D.x, p2.point2D.y);
        ctx.lineTo(p3.point2D.x, p3.point2D.y);
        ctx.closePath();
        ctx.fill();
        // =========================
        // 綠球所在 Cube 的粗黑邊
        // =========================
        if (cube.highlighted) {
            ctx.strokeStyle = "rgba(0,0,0, 0.4)";
            ctx.lineWidth = 3;
            ctx.stroke();
        }
    }
}


function findGoalContainingPoint(point) {
    for (const goalName of goal) {
        const cube = cubes.find(cube => cube.name === goalName);
        if (!cube) {
            continue;
        }
        if (
            point.x >= cube.x &&
            point.x < cube.x + cube.size &&
            point.y >= cube.y &&
            point.y < cube.y + cube.size &&
            point.z >= cube.z &&
            point.z < cube.z + cube.size
        ) {
            return cube;
        }
    }
    return null;
}

function findControlContainingPoint(point) {
    for (const controlName of Control) {
        const cube = cubes.find(cube => cube.name === controlName);
        if (!cube) {
            continue;
        }
        if (
            point.x >= cube.x &&
            point.x < cube.x + cube.size &&
            point.y >= cube.y &&
            point.y < cube.y + cube.size &&
            point.z >= cube.z &&
            point.z < cube.z + cube.size
        ) {
            return cube;
        }
    }
    return null;
}

function drawCrystal(cube) {
    const nearPlayer = isNearPlayerCube(cube);
    const alphaMultiplier = nearPlayer ? 1 : 0.1;
    const basePoints3D = [
        {
            x: cube.x,
            y: cube.y,
            z: cube.z
        },
        {
            x: cube.x + cube.size,
            y: cube.y,
            z: cube.z
        },
        {
            x: cube.x + cube.size,
            y: cube.y + cube.size,
            z: cube.z
        },
        {
            x: cube.x,
            y: cube.y + cube.size,
            z: cube.z
        }
    ];
    const basePoints2D = basePoints3D.map(point => convertPoint(point));
    ctx.beginPath();
    ctx.moveTo(
        basePoints2D[0].point2D.x,
        basePoints2D[0].point2D.y
    );
    for (let i = 1; i < basePoints2D.length; i++) {
        ctx.lineTo(
            basePoints2D[i].point2D.x,
            basePoints2D[i].point2D.y
        );
    }
    ctx.closePath();
    ctx.fillStyle = `rgba(55, 255, 240, ${0.85 * alphaMultiplier})`;
    ctx.fill();
    const cx = cube.x + cube.size / 2;
    const cy = cube.y + cube.size / 2;

    const top = {
        x: cx,
        y: cy,
        z: cube.z + cube.size
    };

    const p1 = {
        x: cube.x + cube.size * 0.25,
        y: cube.y + cube.size * 0.25,
        z: cube.z
    };

    const p2 = {
        x: cube.x + cube.size * 0.75,
        y: cube.y + cube.size * 0.25,
        z: cube.z
    };

    const p3 = {
        x: cube.x + cube.size * 0.75,
        y: cube.y + cube.size * 0.75,
        z: cube.z
    };

    const p4 = {
        x: cube.x + cube.size * 0.25,
        y: cube.y + cube.size * 0.75,
        z: cube.z
    };

    const faces = [
        [top, p1, p2],
        [top, p2, p3],
        [top, p3, p4],
        [top, p4, p1]
    ];

    const faceColors = [
        `rgba(0, 220, 255, ${0.45 * alphaMultiplier})`,
        `rgba(0, 170, 220, ${0.45 * alphaMultiplier})`,
        `rgba(0, 120, 190, ${0.45 * alphaMultiplier})`,
        `rgba(0, 190, 240, ${0.45 * alphaMultiplier})`
    ];

    for (let i = 0; i < faces.length; i++) {
        const face = faces[i];

        const a = convertPoint(face[0]);
        const b = convertPoint(face[1]);
        const c = convertPoint(face[2]);

        ctx.beginPath();

        ctx.moveTo(a.point2D.x, a.point2D.y);
        ctx.lineTo(b.point2D.x, b.point2D.y);
        ctx.lineTo(c.point2D.x, c.point2D.y);
        ctx.closePath();

        ctx.fillStyle = faceColors[i];
        ctx.fill();

        ctx.strokeStyle = `rgba(0, 45, 240, ${0.65 * alphaMultiplier})`
        ctx.lineWidth = 2;
        ctx.stroke();
    }
}

function drawShardCount() {
    const size = 12;
    const spacing = 32;
    const startX = canvas.width - 20;
    const startY = 20;
    ctx.fillStyle = "rgba(150, 220, 255, 0.9)";
    for (let i = 0; i < shardCount; i++) {
        const x = startX - i * spacing;
        ctx.beginPath();
        ctx.moveTo(x, startY - size);
        ctx.lineTo(x - size, startY + size);
        ctx.lineTo(x + size, startY + size);
        ctx.closePath();
        ctx.fill();
    }
}


function drawPoint(point3D, color, alpha = 1, strokeColor = "black") {
    const result = convertPoint(point3D);
    const point2D = result.point2D;
    const radius = getPointRadius(point3D);
    
    ctx.beginPath();
    ctx.arc(point2D.x, point2D.y, radius, 0, Math.PI * 2);
    
    ctx.fillStyle = color;
    ctx.globalAlpha = alpha;
    ctx.fill();

    ctx.strokeStyle = strokeColor; 
    ctx.lineWidth = 1;
    ctx.stroke();
    
    ctx.globalAlpha = 1;
}




function isPlayerCubeEdgeLine(lineStart, lineEnd) {
    // 找出玩家所在的方塊
    const cube = findCubeContainingPoint(movingPoint3D);
    if (!cube) return false;
    const x0 = cube.x;
    const y0 = cube.y;
    const z0 = cube.z;
    const x1 = cube.x + cube.size;
    const y1 = cube.y + cube.size;
    const z1 = cube.z + cube.size;
    const tolerance = 0.001;
    const same = (a, b) => Math.abs(a - b) < tolerance;
    // 線段是否平行 X 軸，並位於方塊邊的延伸線上
    const xLine =
        same(lineStart.y, lineEnd.y) &&
        same(lineStart.z, lineEnd.z) &&
        (same(lineStart.y, y0) || same(lineStart.y, y1)) &&
        (same(lineStart.z, z0) || same(lineStart.z, z1));
    // 線段是否平行 Y 軸
    const yLine =
        same(lineStart.x, lineEnd.x) &&
        same(lineStart.z, lineEnd.z) &&
        (same(lineStart.x, x0) || same(lineStart.x, x1)) &&
        (same(lineStart.z, z0) || same(lineStart.z, z1));
    // 線段是否平行 Z 軸
    const zLine =
        same(lineStart.x, lineEnd.x) &&
        same(lineStart.y, lineEnd.y) &&
        (same(lineStart.x, x0) || same(lineStart.x, x1)) &&
        (same(lineStart.y, y0) || same(lineStart.y, y1));
    return xLine || yLine || zLine;
}


function drawOuterCubeEdges() {
    if (cubes.length === 0) return;
    // 找出整個立方體世界的最外圍座標
    const minX = Math.min(...cubes.map(c => c.x));
    const minY = Math.min(...cubes.map(c => c.y));
    const minZ = Math.min(...cubes.map(c => c.z));
    const maxX = Math.max(...cubes.map(c => c.x + c.size));
    const maxY = Math.max(...cubes.map(c => c.y + c.size));
    const maxZ = Math.max(...cubes.map(c => c.z + c.size));
    // 最大立方體的 8 個頂點
    const corners = [
        { x: minX, y: minY, z: minZ }, // 0
        { x: maxX, y: minY, z: minZ }, // 1
        { x: minX, y: maxY, z: minZ }, // 2
        { x: maxX, y: maxY, z: minZ }, // 3
        { x: minX, y: minY, z: maxZ }, // 4
        { x: maxX, y: minY, z: maxZ }, // 5
        { x: minX, y: maxY, z: maxZ }, // 6
        { x: maxX, y: maxY, z: maxZ }  // 7
    ];
    // 連接頂點，組成 12 條邊
    const edges = [
        [0, 1], [2, 3], [4, 5], [6, 7],
        [0, 2], [1, 3], [4, 6], [5, 7],
        [0, 4], [1, 5], [2, 6], [3, 7]
    ];
    ctx.strokeStyle = "rgba(0,0,0,0.2)";
    ctx.lineWidth = 1.5;
    for (const [a, b] of edges) {
        const p1 = convertPoint(corners[a]);
        const p2 = convertPoint(corners[b]);
        ctx.beginPath();
        ctx.moveTo(p1.point2D.x, p1.point2D.y);
        ctx.lineTo(p2.point2D.x, p2.point2D.y);
        ctx.stroke();
    }
}

function drawLines() {
    for (const line of points3Dline) {
        const lineStart = line[0];
        const lineEnd = line[1];
        const middlePoint = {
            x: (lineStart.x + lineEnd.x) / 2,
            y: (lineStart.y + lineEnd.y) / 2,
            z: (lineStart.z + lineEnd.z) / 2
        };
        const distanceToPlane =
            pointToPlaneDistance(middlePoint);
        const maxDistance = 500;
        const minAlpha = 0.1;
        const maxAlpha = 1;
        let alpha =
            minAlpha +
            (distanceToPlane / maxDistance) *
            (maxAlpha - minAlpha);
        alpha = Math.max(minAlpha, Math.min(maxAlpha, alpha));
        const isBlack = isPlayerCubeEdgeLine(lineStart, lineEnd);
        if (isBlack) {
            ctx.strokeStyle = `rgba(0, 0, 0,0.5)`;
        } else {
            ctx.strokeStyle = `rgba(200, 200, 200, ${0.1*alpha})`;
        }
        ctx.lineWidth = 2;
        ctx.lineWidth = 2;
        const p1 = convertPoint(lineStart);
        const p2 = convertPoint(lineEnd);
        ctx.beginPath();
        ctx.moveTo(
            p1.point2D.x,
            p1.point2D.y
        );
        ctx.lineTo(
            p2.point2D.x,
            p2.point2D.y
        );
        ctx.stroke();
    }
    drawOuterCubeEdges();
}

const elimieffects = [];
const elimieffectColors = [
    "255, 0, 0",
    "255, 60, 0",
    "255, 120, 0",
    "255, 180, 0",
    "255, 222, 0"
];
let elidffectime=0;
function elimieffect() {
    ctx.save();
    ctx.translate(canvas.width / 2, canvas.height / 2);
    // 將玩家 3D 座標轉換成 Canvas 2D 座標
    const result = convertPoint(movingPoint3D);
    const point2D = result.point2D;
    // ===== 原本的三角形特效 =====
    // 三角形底邊
    const p1 = { x: point2D.x - 50, y: point2D.y };
    const p2 = { x: point2D.x + 50, y: point2D.y };

    // 根據 elimieffectColors 裡的每個顏色畫三角形
    for (const color of elimieffectColors) {
        const p3 = {
            x: point2D.x - 50 + Math.random() * 200,
            y: point2D.y - Math.random() * 200
        };
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.lineTo(p3.x, p3.y);
        ctx.closePath();

        ctx.fillStyle = `rgb(${color})`;
        ctx.fill();

        ctx.strokeStyle = `rgb(${color})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();
    }
    ctx.restore();
}


let impacposition={};
let impactime=0;
function impact() {
    ctx.save();
    ctx.translate(canvas.width / 2, canvas.height / 2);
    // 將玩家 3D 座標轉換成 Canvas 2D 座標
    const point2D = impacposition.point2D;
    ctx.beginPath();
    ctx.arc(
        point2D.x,
        point2D.y,
        80-impactime,
        0,
        Math.PI * 2
    );
    ctx.strokeStyle = `rgba(255, 200, 100, ${(impactime/80)})`;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();
}

let rotatime=0;
let rotapoints = [];
function rotateffect() {
    ctx.save();
    ctx.translate(canvas.width / 2, canvas.height / 2);
    const center = { x: 250, y: 250 };
    const r = 550;
    if (rotapoints.length === 0) {
        for (let i = 0; i < 20; i++) {
            const angle = Math.random() * Math.PI * 2;
            const x = center.x + Math.cos(angle) * r;
            const y = center.y + Math.sin(angle) * r;
            const z = 200;
            const originalPoint3D = { x, y, z };
            rotapoints.push(originalPoint3D);
        }
    }
    rotapoints.forEach(point => {
        point.z = (((30-rotatime)/30)*500);
    });
    const converted = rotapoints.map(point => convertPoint(point).point2D);
        for (const point of converted) {
        ctx.beginPath();
        ctx.arc(point.x, point.y, (Math.random()*20), 0, Math.PI * 2);
        const mix = Math.floor(Math.random() * 200); 
        const r = mix;
        const g = mix;
        const b = 255;
        const a = Math.max(0.2, (100 - Math.pow(rotatime - 15, 2) * 4) / 100);
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${a})`;
        ctx.fill();
    }
    ctx.restore();
}


let circleffectime=0;
function circleffect(cubecount) {
    ctx.save();
    ctx.translate(canvas.width / 2, canvas.height / 2);
    // 將方塊 3D 座標轉換成 Canvas 2D 座標
    const cube = cubes.find(cube => cube.name === cubecount);
    if (!cube) {
        ctx.restore();
        return;
    }
    const temporaryCube3D = {
        ...cube,
        x: cube.x + 50,
        y: cube.y + 50,
        z: cube.z + 50
    };
    // 傳入剛剛建立的「臨時複本」進行 3D 投影轉換
    const point2D = convertPoint(temporaryCube3D).point2D;
    // 特效進度：0～1
    const t = Math.max(0, Math.min(1, (50 - circleffectime) / 49));
    // 1. 水晶破裂瞬間的藍白色閃光
    const flashAlpha = Math.max(0, 1 - t * 5);
    const flashRadius = 12 + t * 30;
    if (flashAlpha > 0) {
        const gradient = ctx.createRadialGradient(
            point2D.x, point2D.y, 0,
            point2D.x, point2D.y, flashRadius
        );
        gradient.addColorStop(
            0,
            `rgba(255, 255, 255, ${flashAlpha})`
        );
        gradient.addColorStop(
            0.3,
            `rgba(120, 225, 255, ${flashAlpha * 0.9})`
        );
        gradient.addColorStop(
            1,
            "rgba(0, 191, 255, 0)"
        );
        ctx.beginPath();
        ctx.arc(
            point2D.x,
            point2D.y,
            flashRadius,
            0,
            Math.PI * 2
        );
        ctx.fillStyle = gradient;
        ctx.fill();
    }
    // 2. 向外擴散的藍色光環
    const currentRadius = 5 + t * 150;
    const ringAlpha = Math.max(0, 1 - t);
    ctx.beginPath();
    ctx.arc(
        point2D.x,
        point2D.y,
        currentRadius,
        0,
        Math.PI * 2
    );
    ctx.strokeStyle = `rgba(0, 191, 255, ${ringAlpha})`;
    ctx.lineWidth = 20 * (1 - t) + 0.5;
    ctx.stroke();
    // 3. 水晶裂開時向外迸發的裂痕
    const rayCount = 20;
    for (let i = 0; i < rayCount; i++) {
        const angle =
            (Math.PI * 2 / rayCount) * i + 0.15 * Math.sin(i * 7);
        // 裂痕起點
        const innerRadius = 1 + t * 12;
        // 裂痕終點向外擴散
        const outerRadius = 12 + t * 150;
        const x1 =
            point2D.x + Math.cos(angle) * innerRadius;
        const y1 =
            point2D.y + Math.sin(angle) * innerRadius;
        const x2 =
            point2D.x + Math.cos(angle + 0.08) * (outerRadius * 0.55);
        const y2 =
            point2D.y + Math.sin(angle + 0.08) * (outerRadius * 0.55);
        const x3 =
            point2D.x + Math.cos(angle - 0.04) * outerRadius;
        const y3 =
            point2D.y + Math.sin(angle - 0.04) * outerRadius;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.lineTo(x3, y3);
        ctx.strokeStyle =
            `rgba(100, 220, 255, ${ringAlpha * 0.9})`;
        ctx.lineWidth = 2 * (1 - t) + 0.3;
        ctx.stroke();
    }
    ctx.restore();
}

let bridgtime=0;
function bridgeffect() {
    ctx.save();
    ctx.translate(canvas.width / 2, canvas.height / 2);
    // 將方塊 3D 座標轉換成 Canvas 2D 座標
    for (const bbb of bridge){
        const cube = cubes.find(cube => cube.name === bbb);
        if (!cube) {
            ctx.restore();
            return;
        }
        const temporaryCube3D = {
            ...cube,
            x: cube.x + 50,
            y: cube.y + 50,
            z: cube.z + 50
        };
        // 傳入剛剛建立的「臨時複本」進行 3D 投影轉換
        const point2D = convertPoint(temporaryCube3D).point2D;
        ctx.beginPath();
        ctx.arc(
            point2D.x,
            point2D.y,
            (50+(20-bridgtime)/20*50),
            0,
            Math.PI * 2
        );
        ctx.strokeStyle = `rgba(46, 139, 87, ${(bridgtime/20)*0.3})`;
        ctx.lineWidth = (1+9*(bridgtime/20));
        ctx.stroke();
    }
    ctx.restore();
}

let newleveltime=0;
function newnewlevel(){
    ctx.save(); // 保存當前的畫布狀態
    ctx.translate(canvas.width / 2, canvas.height / 2);
    ctx.font = "bold 250px Arial, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.shadowColor = "rgba(186, 163, 222, 0.6)"; // 使用先前推薦的淺紫色光暈
    ctx.shadowBlur = 15;                          // 光暈模糊程度
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;
    ctx.fillStyle = `rgba(15, 52, 96,${newleveltime/80})`;
    ctx.fillText(`level${currentLevel-4}`, 0, 0);
    ctx.restore();
}

function draw() {
    // 清除 Canvas
    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );
    ctx.save();
    // Canvas 原點移到中央
    ctx.translate(
        canvas.width / 2,
        canvas.height / 2
    );
    // ------------------------------------------
    // 先畫 3D 座標線
    // ------------------------------------------
    const sortedCubes = cubes
        .map(cube => {
            return {
                cube: cube,
                depth: getCubeDepth(cube)
            };
        })
        .sort((a, b) => {
            return a.depth - b.depth;
        });
    for (const item of sortedCubes) {
        const cube = item.cube;
        drawCube(cube);
        if (isShard(cube)) {
            drawCrystal(cube);
        }
    }
    drawLines();
    for (const point3D of points3D) {
        drawPoint(point3D, "red");
    }
    drawPlayerTrails(); 
    drawPoint(
        movingPoint3D,
        "white"
    );
    ctx.restore();
    drawHealth();
    drawShardCount();
    if (elidffectime>0){
        elimieffect();
    }
    if (impactime>=1){
        impact();
    }
    if (rotatime>0){
        rotateffect();
    }
    if (circleffectime>0){
        circleffect(someShard);
    }
    if (bridgtime>0){
        bridgeffect();
    }
    if (currentLevel>=5 && newleveltime>0){
        newnewlevel();
    }
}

function getCubeDepth(cube) {
    const centerX = cube.x + cube.size / 2;
    const centerY = cube.y + cube.size / 2;
    const centerZ = cube.z + cube.size / 2;
    const depth =
        centerX * nx +
        centerY * ny +
        centerZ * nz;
    return depth;
}

let fadeAlpha = 0;
function drawHealth() {
    const radius = 10;
    const spacing = 30;
    const startX = 20;
    const startY = 20;
    ctx.fillStyle = "red";
    for (let i = 0; i < health; i++) {
        ctx.beginPath();
        ctx.arc(
            startX + i * spacing,
            startY,
            radius,
            0,
            Math.PI * 2
        );
        ctx.fill();
    }
    if (health>0){
        if (fadeAlpha>=1){
            fadeAlpha-=0.02
        }
    };
    if (health <= 0) {
        if (fadeAlpha<=1){
            fadeAlpha+=0.02
        }else{
            rebirth();
        };
        ctx.fillStyle = `rgba(0, 0, 0, ${fadeAlpha})`;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
    };
}


// 玩家殘影紀錄
const playerTrails = [];
const trailDuration = 500; // 3 秒，單位是毫秒
const trailInterval = 1;   // 每 0.05 秒記錄一次
let lastTrailTime = 0;
function recordPlayerTrail() {
    const now = performance.now();

    // 每隔一段時間記錄一次玩家位置
    if (now - lastTrailTime >= trailInterval) {
        playerTrails.push({
            x: movingPoint3D.x,
            y: movingPoint3D.y,
            z: movingPoint3D.z,
            time: now
        });
        lastTrailTime = now;
    }
    // 移除超過 ? 秒的殘影
    while (
        playerTrails.length > 0 &&
        now - playerTrails[0].time > trailDuration
    ) {
        playerTrails.shift();
    }
}
function drawPlayerTrails() {
    const now = performance.now();
    for (const trail of playerTrails) {
        const age = now - trail.time;
        if (age >= trailDuration) continue;
        const alpha = 1 - age / trailDuration;

        drawPoint(
            { x: trail.x, y: trail.y, z: trail.z },
            `rgba(0, 0, 0, ${alpha * 0.5})`,
            alpha * 0.9,
            `rgba(0, 0, 0, 0)`
        );
    }
}
