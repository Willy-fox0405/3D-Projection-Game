let audioContext = null;
// 初始化音訊系統
async function initAudio() {
    if (!audioContext) {
        audioContext = new AudioContext();
    }
    if (audioContext.state !== "running") {
        await audioContext.resume();
    }
}

// 統一音效入口
function sound(type, volume = 0.3, pitch = 1) {
    if (!audioContext) {
        audioContext = new AudioContext();
    }
    if (audioContext.state === "suspended") {
        audioContext.resume();
    }
    // 建立聲音來源
    const oscillator = audioContext.createOscillator();

    // 建立音量控制
    const gainNode = audioContext.createGain();

    // 依照音效種類決定基本音調
    let frequency;
    let duration;
    let waveType;

    if (type === "eliminate") {
        volume = 0.9;
    }

    switch (type) {
        case "jump":
            frequency = 600;     // 起始中低音
            duration = 0.5;     // 跳躍音效要短促，0.15 秒最剛好
            waveType = "triangle";
            break;

        case "land":
            frequency = 900;
            duration = 0.1;
            waveType = "sine";
            break;

        case "bridge":
            frequency = 250;
            duration = 0.1;
            waveType = "square";
            break;

        case "eliminate":
            frequency = 50;
            duration = 0.3;
            waveType = "sawtooth";
            break;
        
        case "collect":
            frequency = 1400;
            duration = 0.8;
            waveType = "triangle";
            break;
        
        case "victory":
            frequency = 1950;
            duration = 2;
            waveType = "triangle";
            break;
        
        case "hurt":
            frequency = 115;
            duration = 1.5;
            waveType = "sawtooth";
            break;

        case "rebirth":
            frequency = 40;
            duration = 2;
            waveType = "square";
            break;
        
        case "click":
            frequency = 1450;
            duration = 0.3;
            waveType = "square";
            break;
        
        case "rotate":
            frequency = 400;
            duration = 2;
            waveType = "triangle";
            break;

        default:
            console.warn("未知的音效種類：", type);
            return;
    }

    // 設定音效
    oscillator.type = waveType;
    oscillator.frequency.setValueAtTime(
        frequency * pitch,
        audioContext.currentTime
    );

    // 音量從指定值逐漸降至 0，避免突然中斷產生爆音
    const now = audioContext.currentTime;

    gainNode.gain.setValueAtTime(
        Math.max(0, Math.min(1, volume)),
        now
    );

    gainNode.gain.exponentialRampToValueAtTime(
        0.001,
        now + duration
    );

    // 連接：聲音來源 → 音量控制 → 喇叭
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    // 播放並在結束時停止
    oscillator.start(now);
    oscillator.stop(now + duration);
}