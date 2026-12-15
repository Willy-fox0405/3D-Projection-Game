let solidblock = [];
let monster = [];
let Shard = [];
let goal = [];
let bridge = [];
let Control = [];
let instruction = [];

const cubes = [];

function createCube(x, y, z, size) {
    return {
        x: x,
        y: y,
        z: z,
        size: size,
        // 這顆立方體是否被突顯
        highlighted: false,
        // 六個面
        faces: {
            front: {
                points: [
                    { x: x,       y: y,       z: z },
                    { x: x+size, y: y,       z: z },
                    { x: x+size, y: y+size, z: z },
                    { x: x,       y: y+size, z: z }
                ]
            },
            back: {
                points: [
                    { x: x,       y: y,       z: z+size },
                    { x: x+size, y: y,       z: z+size },
                    { x: x+size, y: y+size, z: z+size },
                    { x: x,       y: y+size, z: z+size }
                ]
            },
            left: {
                points: [
                    { x: x, y: y,       z: z },
                    { x: x, y: y+size, z: z },
                    { x: x, y: y+size, z: z+size },
                    { x: x, y: y,       z: z+size }
                ]
            },
            right: {
                points: [
                    { x: x+size, y: y,       z: z },
                    { x: x+size, y: y+size, z: z },
                    { x: x+size, y: y+size, z: z+size },
                    { x: x+size, y: y,       z: z+size }
                ]
            },
            top: {
                points: [
                    { x: x,       y: y, z: z },
                    { x: x+size, y: y, z: z },
                    { x: x+size, y: y, z: z+size },
                    { x: x,       y: y, z: z+size }
                ]
            },
            bottom: {
                points: [
                    { x: x,       y: y+size, z: z },
                    { x: x+size, y: y+size, z: z },
                    { x: x+size, y: y+size, z: z+size },
                    { x: x,       y: y+size, z: z+size }
                ]
            }
        }
    };
}

for (let x=0;x<5;x++) {
    for (let y=0;y<5;y++) {
        for (let z=0;z<5;z++) {
            const cube = createCube(x * 100, y * 100, z * 100, 100);

            cube.name = `q${cubes.length + 1}`;

            cubes.push(cube);
        }
    }
}

function isSolidBlock(cube) {
    return solidblock.includes(cube.name);
}
function isShard(cube) {
    return Shard.includes(cube.name);
}

function findShardContainingPoint(point) {
    for (const shardName of Shard) {
        const cube = cubes.find(cube => cube.name === shardName);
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

let lland=0;
let soundcd=0;
function isCollidingWithSolidBlock(point) {
    if (isJumping){
        lland=1;
    }
    for (const blockName of solidblock) {
        const cube = cubes.find(cube => cube.name === blockName);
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
            if (lland==1 && soundcd<=0){
                sound('land');
                impacposition = convertPoint(movingPoint3D);
                impactime=80;
                soundcd=30;
                lland=0;
            }
            return true;
        }
    }
    return false;
}

function isCollidingWithMonster(point) {
    for (const monsterName of monster) {
        const cube = cubes.find(cube => cube.name === monsterName);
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
            return true;
        }
    }
    return false;
}

function findMonsterContainingPoint(point) {
    for (const monsterName of monster) {
        const cube = cubes.find(cube => cube.name === monsterName);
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

function findCubeContainingPoint(point) {
    for (const cube of cubes) {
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

function updateHighlightedCube() {
    // 先把所有 Cube 恢復正常
    for (const cube of cubes) {
        cube.highlighted = false;
    }
    // 找綠球所在的 Cube
    const cube = findCubeContainingPoint(movingPoint3D);
    // 如果找到了
    if (cube !== null) {
        cube.highlighted = true;
    }
}