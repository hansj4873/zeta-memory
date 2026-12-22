// 기억 저장
export async function saveMemory(roomId, memory) {
  await chrome.storage.local.set({
    [roomId]: memory,
  });
}

// 기억 조회
export async function getMemory(roomId) {
  const result = await chrome.storage.local.get(roomId);

  return result[roomId] ?? null;
}

// 기억 삭제
export async function deleteMemory(roomId) {
  if (!roomId) {
    throw new Error("대화방 ID가 없습니다.");
  }

  await chrome.storage.local.remove(roomId);
}
