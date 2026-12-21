import { getLastChatText } from "./ChatReader.js";
import { appendChatMessage } from "./ChatWriter.js";
import { createMemoryPrompt, updateMemoryPrompt } from "./Prompt.js";
import { getRoomId } from "./ChatRoom.js";
import { saveMemory, getMemory } from "./Storage.js";

// 저장된 기억 불러오기
export async function handleLoadMemory() {
  try {
    const roomId = await getRoomId();

    if (!roomId) {
      console.error("대화방 ID 조회 실패");
      return;
    }

    const memory = await getMemory(roomId);

    if (!memory?.trim()) {
      console.log("저장된 기억이 없습니다.");
      return;
    }

    appendChatMessage(memory);
  } catch (error) {
    console.error("기억 불러오기 실패:", error);
  }
}

// 마지막 채팅 내용 저장
export async function handleSaveMemory() {
  try {
    const roomId = await getRoomId();
    const text = getLastChatText();

    if (!roomId || !text?.trim()) {
      console.error("저장할 내용 또는 대화방 ID가 없습니다.");
      return;
    }

    console.log(text);

    const dialog = document.createElement("dialog");
    const preview = document.createElement("pre");
    const save = document.createElement("button");
    const cancel = document.createElement("button");

    preview.textContent = text;
    preview.style.whiteSpace = "pre-wrap";

    save.textContent = "기억 저장 (기존 내용 덮어쓰기)";
    cancel.textContent = "취소";

    save.onclick = async () => {
      try {
        await saveMemory(roomId, text);
        console.log("기억 저장 완료");
        dialog.close();
      } catch (error) {
        console.error("기억 저장 실패:", error);
      }
    };

    cancel.onclick = () => dialog.close();
    dialog.onclose = () => dialog.remove();

    dialog.append(preview, save, cancel);
    document.body.appendChild(dialog);
    dialog.showModal();
  } catch (error) {
    console.error("기억 추출 실패:", error);
  }
}

// 기억 생성 및 갱신 요청
export async function handleMemoryPrompt() {
  try {
    const roomId = await getRoomId();

    if (!roomId) {
      console.error("대화방 ID 조회 실패");
      return;
    }

    const memory = await getMemory(roomId);

    let prompt;

    if (memory?.trim()) {
      prompt = updateMemoryPrompt(memory);
    } else {
      prompt = createMemoryPrompt();
    }

    const result = appendChatMessage(prompt);

    if (!result) {
      console.error("기억 요청문 입력 실패");
    }
  } catch (error) {
    console.error("기억 요청문 생성 실패:", error);
  }
}
