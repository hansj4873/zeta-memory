// 기억 도우미 메인 버튼 생성
function createMemoryButton() {
  const button = document.createElement("button");

  button.id = "zeta-memory-button";
  button.type = "button";
  button.textContent = "기억 도우미";

  button.style.cssText = `
    background-color: #333333;
    color: white;
    border: none;
    border-radius: 12px;
    padding: 6px 12px;
    margin-right: 8px;
    font-size: 14px;
    font-weight: 600;
    white-space: nowrap;
    flex-shrink: 0;
    cursor: pointer;
  `;

  return button;
}

// 하위 메뉴 버튼 생성
function createMenuItem(text) {
  const button = document.createElement("button");

  button.type = "button";
  button.textContent = text;

  button.style.cssText = `
    width: 100%;
    padding: 12px 16px;
    background-color: transparent;
    color: white;
    border: none;
    border-radius: 8px;
    font-size: 14px;
    text-align: left;
    cursor: pointer;
    white-space: nowrap;
  `;

  button.addEventListener("mouseenter", () => {
    button.style.backgroundColor = "#454545";
  });

  button.addEventListener("mouseleave", () => {
    button.style.backgroundColor = "transparent";
  });

  return button;
}

// 기억 도우미 메뉴 생성
export function createMemoryMenu() {
  const container = document.createElement("div");

  container.id = "zeta-memory-menu";
  container.style.flexShrink = "0";

  // 메인 버튼 생성
  const mainButton = createMemoryButton();

  // 모달 생성
  const dialog = document.createElement("dialog");

  // 모달 외부 클릭 시 닫기 허용
  dialog.setAttribute("closedby", "any");

  dialog.style.cssText = `
    width: 320px;
    max-width: 90vw;
    padding: 20px;
    background-color: #252525;
    color: white;
    border: 1px solid #404040;
    border-radius: 16px;
    margin: auto;
    box-sizing: border-box;
    box-shadow: 0 8px 30px rgba(0, 0, 0, 0.5);
  `;

  // 모달 제목
  const title = document.createElement("h3");

  title.textContent = "기억 도우미";

  title.style.cssText = `
    font-size: 18px;
    font-weight: 600;
    margin: 0 0 16px 0;
  `;

  // 기능 버튼 생성
  const promptButton = createMenuItem("기억 생성 / 갱신");
  const saveButton = createMenuItem("기억 저장");
  const loadButton = createMenuItem("기억 불러오기");
  const closeButton = createMenuItem("닫기");

  // 닫기 버튼 스타일
  closeButton.style.textAlign = "center";
  closeButton.style.marginTop = "12px";
  closeButton.style.color = "#aaaaaa";

  // 모달 내부 구성
  dialog.append(title, promptButton, saveButton, loadButton, closeButton);

  // 메인 버튼 클릭 시 모달 열기
  mainButton.addEventListener("click", () => {
    dialog.showModal();
  });

  // 닫기 버튼 클릭 시 모달 닫기
  closeButton.addEventListener("click", () => dialog.close());

  // 전체 메뉴 조립
  container.append(mainButton, dialog);

  return {
    container,
    dialog,
    promptButton,
    saveButton,
    loadButton,
  };
}
