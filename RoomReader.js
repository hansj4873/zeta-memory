// 현재 대화방 ID 추출
function getRoomId() {
  const match = location.pathname.match(
    /\/rooms\/([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})\/?$/i,
  );

  return match ? match[1] : null;
}

// 채팅 iframe 탐색
function getChatFrame() {
  return document.querySelector(
    'iframe[src^="https://frame.pingpong.ai/v2/index.html"]',
  );
}

// iframe으로부터 메시지 수신
window.addEventListener("message", (event) => {
  // 발신자 출처 검증
  if (event.origin !== "https://frame.pingpong.ai") {
    return;
  }

  // 요청 종류 검증
  if (event.data?.type !== "GET_ROOM_ID") {
    return;
  }

  // 발신 창 검증
  const chatFrame = getChatFrame();

  if (!chatFrame || event.source !== chatFrame.contentWindow) {
    return;
  }

  // 현재 대화방 ID 추출
  const roomId = getRoomId();

  // 요청한 iframe에 응답
  event.source.postMessage(
    {
      type: "ROOM_ID_RESPONSE",
      roomId: roomId,
    },
    event.origin,
  );
});

// 기억 관련 기능 실행 요청
function sendMemoryAction(action) {
  const chatFrame = getChatFrame();

  if (!chatFrame?.contentWindow) {
    console.error("채팅 iframe을 찾을 수 없습니다.");
    return;
  }

  chatFrame.contentWindow.postMessage(
    {
      type: "ZETA_MEMORY_ACTION",
      action: action,
    },
    "https://frame.pingpong.ai",
  );
}

// 기억 도우미 메뉴 초기화
async function initMemoryMenu() {
  const { createMemoryMenu } = await import(chrome.runtime.getURL("JS/Ui.js"));

  const {
    container,
    dialog,
    promptButton,
    saveButton,
    loadButton,
    manageButton,
  } = createMemoryMenu();

  // 기억 생성 및 갱신
  promptButton.addEventListener("click", () => {
    dialog.close();
    sendMemoryAction("PROMPT");
  });

  // 기억 저장
  saveButton.addEventListener("click", () => {
    dialog.close();
    sendMemoryAction("SAVE");
  });

  // 기억 불러오기
  loadButton.addEventListener("click", () => {
    dialog.close();
    sendMemoryAction("LOAD");
  });

  manageButton.addEventListener("click", () => {
    dialog.close();
    sendMemoryAction("MANAGE");
  });

  // 상단 메뉴에 기억 도우미 배치
  function insertMemoryMenu() {
    // 이미 메뉴가 존재하면 종료
    if (document.getElementById("zeta-memory-menu")) return;

    const modelButton = document.querySelector(
      '[data-testid="chat-header-model"]',
    );

    if (!modelButton) return;

    modelButton.parentElement.before(container);
  }

  insertMemoryMenu();

  // 제타의 화면이 다시 렌더링될 경우 재배치
  const observer = new MutationObserver(insertMemoryMenu);

  observer.observe(document.body, {
    childList: true,
    subtree: true,
  });
}

initMemoryMenu().catch(console.error);
