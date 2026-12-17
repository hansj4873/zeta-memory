//현재 채팅의 마지막 메시지 원문을 반환
export function getLastChatText() {
  const chats = document.querySelectorAll('[role="log"] .chat');

  if (chats.length === 0) {
    return null;
  }

  const lastChat = chats[chats.length - 1];

  return lastChat.innerText.trim();
}

//현재 채팅 영역의 메시지를 수집하여 객체 배열로 반환
export function getChatMessages() {
  //role이 log인 요소의 하위에 있는 chat 클래스 요소만
  const chats = document.querySelectorAll('[role="log"] .chat');

  const messages = [];

  chats.forEach((chat, index) => {
    //메시지 주체 판별
    const role = getMessageRole(chat);

    //메시지 내부의 대사 및 지문 추출
    const contents = getMessageContents(chat);

    if (contents.length === 0) {
      console.log("추출 실패 HTML", chat.outerHTML);
      console.log("추출 실패 TEXT", chat.innerText);
    }

    //메시지 객체 생성 후 배열에 추가
    messages.push({
      index: index,
      role: role,
      contents: contents,
    });
  });

  return messages;
}

//메세지의 주체판단
//채팅 HTML 요소 하나를 매개변수로 받아 메시지 유형을 문자열로 반환
function getMessageRole(chat) {
  //chat에서 부모방향으로 .message-context-menu-trigger 클래스를 지닌 요소 탐색
  const bubble = chat.closest(".message-context-menu-trigger");

  if (!bubble) {
    //없을 경우
    return "unknown";
  }

  //class가 self-end면 오른쪽 -> 유저
  if (bubble.classList.contains("self-end")) {
    return "user";
  }

  //class가 self-start면 왼쪽 -> 캐릭터
  if (bubble.classList.contains("self-start")) {
    return "character";
  }

  return "narrator";
}

//메세지의 내용판단
//하나의 문단을 받음
function getMessageContents(chat) {
  const contents = [];

  //chat은 하나의 문단에서 p를 전부
  //근데 일부 메시지는 p로 감싸지지 않는 것을 확인
  let paragraphs = chat.querySelectorAll("p");

  if (paragraphs.length === 0) {
    paragraphs = [chat];
  }

  paragraphs.forEach((paragraph) => {
    //텍스트 추출, 문단 앞뒤의 불필요한 공백과 줄바꿈을 제거
    const text = paragraph.innerText.trim();

    if (text === "") {
      return;
    }

    let type;
    //이게 있으면 지문
    if (paragraph.querySelector("em")) {
      type = "description";
    } //없으면 대사
    else {
      type = "dialogue";
    }
    //객체 생성해서 배열에 추가
    contents.push({
      type: type,
      text: text,
    });
  });

  return contents;
}
