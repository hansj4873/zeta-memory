// 부모 창에 현재 대화방 ID 요청
export function getRoomId() {
  return new Promise((resolve, reject) => {
    // 응답 대기 시간 설정
    const timeout = setTimeout(() => {
      window.removeEventListener("message", handleMessage);

      reject(new Error("대화방 ID 요청 시간 초과"));
    }, 3000);

    // 부모 창의 응답 처리
    function handleMessage(event) {
      if (event.origin !== "https://zeta-ai.io") {
        return;
      }

      if (event.source !== window.parent) {
        return;
      }

      if (event.data?.type !== "ROOM_ID_RESPONSE") {
        return;
      }

      // 타이머 및 이벤트 리스너 제거
      clearTimeout(timeout);
      window.removeEventListener("message", handleMessage);

      const roomId = event.data.roomId;

      if (!roomId) {
        reject(new Error("대화방 ID를 찾을 수 없습니다."));
        return;
      }

      resolve(roomId);
    }

    // 응답 수신 준비
    window.addEventListener("message", handleMessage);

    // 부모 창에 요청 전송
    window.parent.postMessage(
      {
        type: "GET_ROOM_ID",
      },
      "https://zeta-ai.io",
    );
  });
}
