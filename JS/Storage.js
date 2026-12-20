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
