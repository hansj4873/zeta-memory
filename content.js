import { getChatMessages, getLastChatText } from "./JS/ChatReader.js";
import { createMemoryButton } from "./JS/Ui.js";
import { appendChatMessage } from "./JS/ChatWriter.js";
import { createMemoryPrompt } from "./JS/Prompt.js";
import { getRoomId } from "./JS/ChatRoom.js";
import { saveMemory, getMemory } from "./JS/Storage.js";

const button = createMemoryButton();

button.addEventListener("click", async (event) => {
  // 저장된 기억 불러오기
  if (event.ctrlKey) {
    try {
      const roomId = await getRoomId();

      if (!roomId) {
        console.error("대화방 ID 조회 실패");
        return;
      }

      const memory = await getMemory(roomId);

      if (!memory) {
        console.log("저장된 기억이 없습니다.");
        return;
      }

      appendChatMessage(memory);
    } catch (error) {
      console.error("기억 불러오기 실패:", error);
    }

    return;
  }

  // 마지막 채팅 내용 저장
  if (event.shiftKey) {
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

    return;
  }

  //입력창에 기억요약 프롬프트 입력
  const prompt = createMemoryPrompt();

  const result = appendChatMessage(prompt);

  if (!result) {
    console.error("기억 생성 요청문 입력 실패");
  }
});

//생성한 버튼을 현재 문서의 body에 자식 요소로 추가
document.body.appendChild(button);
