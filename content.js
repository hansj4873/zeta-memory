import { getChatMessages, getLastChatText } from "./JS/ChatReader.js";
import { createMemoryButton } from "./JS/Ui.js";
import { appendChatMessage } from "./JS/ChatWriter.js";
import { createMemoryPrompt } from "./JS/Prompt.js";

const button = createMemoryButton();

button.addEventListener("click", (event) => {
  if (event.shiftKey) {
    const text = getLastChatText();

    console.log(text);

    return;
  }

  const prompt = createMemoryPrompt();

  const result = appendChatMessage(prompt);

  if (!result) {
    console.error("기억 생성 요청문 입력 실패");
  }
});

//생성한 버튼을 현재 문서의 body에 자식 요소로 추가
document.body.appendChild(button);
