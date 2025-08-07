const { app, BrowserWindow } = require("electron");
const io = require("socket.io-client");
const ks = require("node-key-sender");

let mainWindow;
let lastInput = ""; // 紀錄上一輪輸入
let isProcessing = false; // 防止並發處理
let pendingText = null; // 儲存待處理的文字

// 處理文字的主要函數
async function processText(msg) {
  try {
    // 如果內容完全相同，直接跳過
    if (msg === lastInput) {
      console.log("🔄 內容相同，跳過處理");
      return;
    }

    console.log(`\n=== 新的打字事件 ===`);
    console.log(`📝 收到文字: "${msg}" (長度: ${msg.length})`);
    console.log(`📝 上次文字: "${lastInput}" (長度: ${lastInput.length})`);

    // 找出共同前綴的長度
    let commonPrefixLength = 0;
    const minLength = Math.min(msg.length, lastInput.length);

    console.log(`🔍 開始比對，最短長度: ${minLength}`);

    for (let i = 0; i < minLength; i++) {
      if (msg[i] === lastInput[i]) {
        commonPrefixLength++;
        console.log(`✅ 第${i}字符相同: "${msg[i]}"`);
      } else {
        console.log(`❌ 第${i}字符不同: "${msg[i]}" vs "${lastInput[i]}"`);
        break;
      }
    }

    console.log(`📏 共同前綴長度: ${commonPrefixLength}`);

    // 刪除不匹配的部分
    const deletionCount = lastInput.length - commonPrefixLength;
    if (deletionCount > 0) {
      console.log(`🔙 需要刪除 ${deletionCount} 個字符`);
      for (let i = 0; i < deletionCount; i++) {
        console.log(`🔙 發送第${i + 1}個 backspace`);
        await ks.sendKey("backspace");
        await new Promise((resolve) => setTimeout(resolve, 15)); // 稍微增加延遲
      }
    }

    // 輸入新的部分
    const newText = msg.slice(commonPrefixLength);
    if (newText.length > 0) {
      console.log(`⌨️ 需要輸入: "${newText}"`);
      await ks.sendText(newText);
    } else {
      console.log(`✅ 無需輸入新文字`);
    }

    console.log(`✅ 更新 lastInput: "${msg}"`);
    lastInput = msg;
    console.log(`=== 處理完成 ===\n`);
  } catch (err) {
    console.error("❌ 打字失敗:", err);
  }
}

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 300,
    height: 200,
    webPreferences: {
      nodeIntegration: true,
    },
  });

  mainWindow.loadURL("data:text/html,<h2>Remote Typer Running...</h2>");
  mainWindow.setAlwaysOnTop(true); // 永遠置頂
}

app.whenReady().then(() => {
  createWindow();

  const socket = io("http://localhost:3000");
  socket.emit("register", "desktop");

  // 添加重置功能，按 Ctrl+R 重置狀態
  mainWindow.webContents.on("before-input-event", (event, input) => {
    if (input.control && input.key.toLowerCase() === "r") {
      console.log("🔄 重置所有狀態");
      lastInput = "";
      isProcessing = false;
      pendingText = null;
      event.preventDefault();
    }
  });

  socket.on("text", async (msg) => {
    // 如果正在處理，就儲存最新的文字待處理（防抖機制）
    if (isProcessing) {
      console.log(`⏳ 正在處理中，儲存待處理文字: "${msg}"`);
      pendingText = msg;
      return;
    }

    // 開始處理
    isProcessing = true;

    try {
      await processText(msg);

      // 檢查是否有待處理的文字
      while (pendingText && pendingText !== lastInput) {
        console.log(`📋 處理待處理文字: "${pendingText}"`);
        const textToProcess = pendingText;
        pendingText = null;
        await processText(textToProcess);
      }
    } finally {
      isProcessing = false;
    }
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});
