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
