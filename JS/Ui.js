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

  /// 기능 버튼 생성
  const promptButton = createMenuItem("기억 생성 / 갱신");
  const saveButton = createMenuItem("기억 저장");
  const loadButton = createMenuItem("기억 불러오기");
  const manageButton = createMenuItem("기억 조회(수정/삭제)");
  const closeButton = createMenuItem("닫기");

  // 닫기 버튼 스타일
  closeButton.style.textAlign = "center";
  closeButton.style.marginTop = "12px";
  closeButton.style.color = "#aaaaaa";

  // 모달 내부 구성
  dialog.append(
    title,
    promptButton,
    saveButton,
    loadButton,
    manageButton,
    closeButton,
  );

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
    manageButton,
  };
}

// 기억 편집 모달 생성
export function createMemoryEditor(mode = "SAVE") {
  const dialog = document.createElement("dialog");
  const preview = document.createElement("textarea");
  const save = document.createElement("button");
  const cancel = document.createElement("button");
  const buttonGroup = document.createElement("div");
  const edit = document.createElement("button");
  const remove = document.createElement("button");

  Object.assign(dialog.style, {
    position: "fixed",
    inset: "0",
    margin: "auto",
    width: "min(600px, 90vw)",
    maxHeight: "85dvh",
    boxSizing: "border-box",
    padding: "24px",
    backgroundColor: "#222222",
    color: "#ffffff",
    border: "1px solid #444444",
    borderRadius: "16px",
    overflowY: "auto",
  });

  Object.assign(preview.style, {
    display: "block",
    width: "100%",
    height: "50dvh",
    boxSizing: "border-box",
    padding: "16px",
    backgroundColor: "#151515",
    color: "#ffffff",
    border: "1px solid #444444",
    borderRadius: "10px",
    fontSize: "15px",
    lineHeight: "1.6",
    resize: "vertical",
    overflowY: "auto",
  });

  Object.assign(buttonGroup.style, {
    display: "flex",
    justifyContent: "flex-end",
    gap: "10px",
    marginTop: "16px",
    flexWrap: "wrap",
  });

  Object.assign(save.style, {
    padding: "10px 18px",
    backgroundColor: "#6c4ee3",
    color: "white",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
    fontSize: "14px",
  });

  Object.assign(cancel.style, {
    padding: "10px 18px",
    backgroundColor: "#444444",
    color: "white",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
    fontSize: "14px",
  });

  Object.assign(edit.style, {
    padding: "10px 18px",
    backgroundColor: "#6c4ee3",
    color: "white",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
    fontSize: "14px",
  });

  Object.assign(remove.style, {
    padding: "10px 18px",
    backgroundColor: "#c0392b",
    color: "white",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
    fontSize: "14px",
    marginRight: "auto",
  });

  save.textContent = "기억 저장 (기존 내용 덮어쓰기)";
  cancel.textContent = "취소";
  edit.textContent = "수정";
  remove.textContent = "삭제";

  // 삭제 확인용 요소 생성
  const confirmDelete = remove.cloneNode(true);
  const cancelDelete = cancel.cloneNode(true);
  const deleteMessage = document.createElement("p");

  confirmDelete.textContent = "삭제 확정";
  confirmDelete.style.marginRight = "0";

  cancelDelete.textContent = "취소";

  deleteMessage.textContent = "현재 대화방의 기억을 정말 삭제하시겠습니까?";

  Object.assign(deleteMessage.style, {
    color: "#ff6b6b",
    fontSize: "15px",
    fontWeight: "bold",
    textAlign: "center",
    marginTop: "16px",
  });

  let originalMemory = "";

  // 조회 및 수정 상태 전환
  function setEditMode(isEditing) {
    preview.readOnly = !isEditing;

    if (isEditing) {
      // 수정 상태
      preview.style.backgroundColor = "#151515";
      preview.style.border = "1px solid #444444";
      preview.style.resize = "vertical";

      save.textContent = "수정 저장";
      cancel.textContent = "취소";

      buttonGroup.replaceChildren(cancel, save);

      preview.focus();
    } else {
      // 조회 상태
      preview.style.backgroundColor = "transparent";
      preview.style.border = "1px solid transparent";
      preview.style.resize = "none";

      cancel.textContent = "닫기";

      buttonGroup.replaceChildren(remove, cancel, edit);
    }
  }

  // 수정 버튼 클릭
  edit.onclick = () => {
    originalMemory = preview.value;
    setEditMode(true);
  };

  // 삭제 버튼 클릭
  remove.onclick = () => {
    buttonGroup.before(deleteMessage);
    buttonGroup.replaceChildren(cancelDelete, confirmDelete);
  };

  // 삭제 취소 버튼 클릭
  cancelDelete.onclick = () => {
    deleteMessage.remove();
    setEditMode(false);
  };

  // 취소 및 닫기 버튼 클릭
  cancel.onclick = () => {
    if (mode === "MANAGE" && !preview.readOnly) {
      preview.value = originalMemory;
      preview.setCustomValidity("");
      setEditMode(false);
    } else {
      dialog.close();
    }
  };

  dialog.onclose = () => dialog.remove();

  // 실행 모드에 따른 초기 상태 설정
  if (mode === "MANAGE") {
    setEditMode(false);
  } else {
    buttonGroup.append(cancel, save);
  }

  dialog.append(preview, buttonGroup);

  return {
    dialog,
    preview,
    save,
    confirmDelete,
    cancelDelete,
    deleteMessage,
    setEditMode,
  };
}
