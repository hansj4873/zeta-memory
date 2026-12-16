import { getChatMessages } from "./JS/ChatReader.js";
import { createMemoryButton } from "./JS/Ui.js";

const button = createMemoryButton();

button.addEventListener("click", () => {
  const messages = getChatMessages();

  console.log(messages);
});

//생성한 버튼을 현재 문서의 body에 자식 요소로 추가
document.body.appendChild(button);
