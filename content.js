import { getChatMessages, getLastChatText } from "./JS/ChatReader.js";
import { createMemoryButton } from "./JS/Ui.js";
import { appendChatMessage } from "./JS/ChatWriter.js";
import { createMemoryPrompt } from "./JS/Prompt.js";
import { getRoomId } from "./JS/ChatRoom.js";

const button = createMemoryButton();

button.addEventListener("click", async (event) => {
  //대화방 id 조회
  if (event.ctrlKey) {
    try {
      const roomId = await getRoomId();

      console.log("현재 대화방 ID:", roomId);
    } catch (error) {
      console.error("대화방 ID 조회 실패:", error);
    }

    return;
  }

  //마지막 채팅 본문 추출
  if (event.shiftKey) {
    const text = getLastChatText();

    console.log(text);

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
