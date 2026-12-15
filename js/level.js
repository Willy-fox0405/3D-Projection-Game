const Level1 = {
    solidblock: ["q11","q36","q61","q86","q12","q37","q62","q13","q38","q14"],
    monster: [],
    Shard: [],
    goal: [],
    bridge: [],
    Control: [],
    instruction: ["練習基本的操作\n按下AD左右行動\n按下QE轉方塊\n按下W跳躍\n長按下S下落攻擊\n靠近方塊才會明顯顯示出來 遠離的都淺淺的",
        "W：跳躍","A：向左移動","D：向右移動","S：長按下落","Q：左轉視角","E：右轉視角","R：在特定方塊裡面互動 別急後面有教學"]
};
const Level2 = {
    solidblock: [],
    monster: [],
    Shard: ["q101", "q106"],
    goal: ["q16"],
    bridge: [],
    Control: [],
    instruction: ["收集尖尖水晶 藍色出口才會開啟\n碰到水晶按下R可以收集 收集到的數量會顯示在右上角\n收集完藍色出口會變深藍色 這時候到出口按下R就可以通關啦~",
        "W：跳躍","A：向左移動","D：向右移動","S：長按下落","Q：左轉視角","E：右轉視角","R：在特定方塊裡面互動"]
};
const Level3 = {
    solidblock: [],
    monster: [],
    Shard: [],
    goal: [],
    bridge: ["q51", "q56"],
    Control: ["q101"],
    instruction: ["到黃色控制台按下R可以操控綠色的橋的虛實\n深色是實體可以踩上去 淺色是虛體",
        "W：跳躍","A：向左移動","D：向右移動","S：長按下落","Q：左轉視角","E：右轉視角","R：在特定方塊裡面互動"]
};
const Level4 = {
    solidblock: ["q106","q111","q116","q107","q112","q108",],
    monster: ["q101"],
    Shard: [],
    goal: [],
    bridge: [],
    Control: [],
    instruction: ["碰到紅色怪物會受傷回到原點 並扣一下血\n血量顯示在左上方 血量歸零會重置那一關\n可以在空中長按S下落攻擊來破壞掉怪物方塊",
        "W：跳躍","A：向左移動","D：向右移動","S：長按下落","Q：左轉視角","E：右轉視角","R：在特定方塊裡面互動 別急後面有教學"]
};
const Level5 = {
    solidblock: ["q1","q7","q13","q19","q24","q4","q29","q53","q77","q101",],
    monster: [],
    Shard: ["q25", "q5"],
    goal: ["q96"],
    bridge: [],
    Control: [],
    instruction: ["棕色:一般方塊 紅色:怪物方塊\n黃色方塊:控制台 綠色方塊:可變方塊\n藍尖方塊:水晶 藍色方塊:通關出口",
        "W：跳躍","A：向左移動","D：向右移動","S：長按下落","Q：左轉視角","E：右轉視角","R：特定方塊互動"]
};
const Level6 = {
    solidblock: ["q6","q31","q56","q81","q106","q16","q41","q66","q91","q116",],
    monster: [],
    Shard: ["q11", "q3"],
    goal: ["q21"],
    bridge: ["q2","q27","q52","q77","q102","q12","q37","q62","q87","q112",],
    Control: ["q71"],
    instruction: ["棕色:一般方塊 紅色:怪物方塊\n黃色方塊:控制台 綠色方塊:可變方塊\n藍尖方塊:水晶 藍色方塊:通關出口",
        "W：跳躍","A：向左移動","D：向右移動","S：長按下落","Q：左轉視角","E：右轉視角","R：特定方塊互動"]
};
const Level7 = {
    solidblock: ["q26","q76","q6","q31","q81","q106","q16","q41","q91","q116","q46","q96"],
    monster: ["q11","q36","q61","q86","q111","q51","q56","q66","q71",],
    Shard: ["q21", "q101"],
    goal: ["q1"],
    bridge: [],
    Control: [],
    instruction: ["棕色:一般方塊 紅色:怪物方塊\n黃色方塊:控制台 綠色方塊:可變方塊\n藍尖方塊:水晶 藍色方塊:通關出口",
        "W：跳躍","A：向左移動","D：向右移動","S：長按下落","Q：左轉視角","E：右轉視角","R：特定方塊互動"]
};
const Level8 = {
    solidblock: ["q51","q52","q26","q3","q22", "q21","q49","q74","q99","q9","q124","q112", "q118","q107", "q101"],
    monster: ["q76", "q44"],
    Shard: ["q23", "q63"],
    goal: ["q4"],
    bridge: ["q62", "q14","q19", "q87", "q24"],
    Control: ["q46"],
    instruction: ["棕色:一般方塊 紅色:怪物方塊\n黃色方塊:控制台 綠色方塊:可變方塊\n藍尖方塊:水晶 藍色方塊:通關出口",
        "W：跳躍","A：向左移動","D：向右移動","S：長按下落","Q：左轉視角","E：右轉視角","R：特定方塊互動"]
};


const levels = [
    Level1,
    Level2,
    Level3,
    Level4,
    Level5,
    Level6,
    Level7,
    Level8,
];

function rebirth(){
    sound('rebirth');
    levelcall(currentLevel);
}


let currentLevel = 0;
function levelcall(n) {
    let level = levels[n - 1];
    if (!level) {
        console.log("找不到這個關卡");
        document.getElementById("allclear").classList.add("show");
        return;
    }
    newleveltime=80;
    movingPoint3D.x = 499;
    movingPoint3D.y = 499;
    movingPoint3D.z = 1;
    currentLevel = n;
    health=3;
    shardCount=0;
    // 清空目前關卡資料
    solidblock.length = 0;
    monster.length = 0;
    Shard.length = 0;
    goal.length = 0;
    bridge.length = 0;
    Control.length = 0;
    instruction.length = 0;
    // 載入新關卡資料
    solidblock.push(...level.solidblock);
    monster.push(...level.monster);
    Shard.push(...level.Shard);
    goal.push(...level.goal);
    bridge.push(...level.bridge);
    Control.push(...level.Control);
    instruction.push(...level.instruction);
    // Bridge 預設是實心的
    solidblock.push(...bridge);
    console.log(`Level ${n} 載入完成`);
    updateContinueButton();
    updateInstruction();
    if (currentLevel < 5) {
        gamePanelOverlay.style.display = "flex";
    }else{
        gamePanelOverlay.style.display = "none";
    }
}

const instructionElement = document.querySelector(".instruction");
const gamePanelContent = document.getElementById("gamePanelContent");

function updateInstruction() {
    instructionElement.innerHTML = "";
    // 將目前關卡 instruction 的第 0 項放進面板
    gamePanelContent.textContent = instruction[0] || ""; 
    instruction.slice(1).forEach((text, index) => {
        const line = document.createElement("div");
        // 把開頭的按鍵抓出來
        const match = text.match(/^([A-Za-z]+)(：|:)(.*)$/);
        if (match) {
            const key = document.createElement("span");
            key.className = "key";
            key.textContent = match[1];
            line.appendChild(key);
            line.appendChild(
                document.createTextNode(match[2] + match[3])
            );
        } else {
            line.textContent = text;
        }
        instructionElement.appendChild(line);
    });
}

const openPanelButton =
    document.getElementById("openPanelButton");
const closePanelButton =
    document.getElementById("closePanelButton");
const gamePanelOverlay =
    document.getElementById("gamePanelOverlay");
// 開啟面板
openPanelButton.addEventListener("click", () => {
    sound('click');
    gamePanelOverlay.style.display = "flex";
    // 清除關閉動畫狀態
    gamePanelOverlay.classList.remove("closing");
});

// 關閉面板動畫
function closePanel() {
    sound('click');
    gamePanelOverlay.classList.add("closing");

    // 等動畫結束後才真正隱藏
    setTimeout(() => {
        gamePanelOverlay.style.display = "none";
        gamePanelOverlay.classList.remove("closing");
    }, 400);
}

// 關閉按鈕
closePanelButton.addEventListener("click", () => {
    closePanel();
});

// 點擊面板外的黑色區域也可以關閉
gamePanelOverlay.addEventListener("click", (event) => {
    if (event.target === gamePanelOverlay) {
        closePanel();
    }
});