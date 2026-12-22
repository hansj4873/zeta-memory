import {
  handleMemoryPrompt,
  handleSaveMemory,
  handleLoadMemory,
  handleManageMemory,
} from "./JS/MemoryHandler.js";

// 부모 문서에서 전달한 메시지 수신
window.addEventListener("message", async (event) => {
  // 메시지를 보낸 사이트 확인
  if (event.origin !== "https://zeta-ai.io") {
    return;
  }

  // 부모 창에서 보낸 메시지인지 확인
  if (event.source !== window.parent) {
    return;
  }

  // 기억 도우미의 요청인지 확인
  if (event.data?.type !== "ZETA_MEMORY_ACTION") {
    return;
  }

  // 요청한 기능에 따라 실행
  switch (event.data.action) {
    case "PROMPT":
      await handleMemoryPrompt();
      break;

    case "SAVE":
      await handleSaveMemory();
      break;

    case "LOAD":
      await handleLoadMemory();
      break;

    case "MANAGE":
      await handleManageMemory();
      break;

    default:
      console.warn("알 수 없는 기억 요청입니다.");
      break;
  }
});
