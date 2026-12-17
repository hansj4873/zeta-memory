//기존 입력 내용을 유지하면서 문자열 추가
export function appendChatMessage(text) {
  const chatInput = getChatInput();

  if (!chatInput || chatInput.disabled || chatInput.readOnly) {
    return false;
  }

  const separator = chatInput.value === "" ? "" : "\n";
  const newValue = chatInput.value + separator + text;

  //최대 입력 길이 초과 방지
  if (chatInput.maxLength >= 0 && newValue.length > chatInput.maxLength) {
    return false;
  }

  chatInput.value = newValue;

  chatInput.dispatchEvent(new Event("input", { bubbles: true }));

  return true;
}

//현재 채팅 입력창을 탐색
function getChatInput() {
  return document.querySelector('textarea[name="message"]');
}
