// 기억 도우미 메인 버튼 생성
function createMemoryButton() {
  const button = document.createElement("button");

  button.id = "zeta-memory-button";
  button.type = "button";
  button.textContent = "기억 도우미";

  return button;
}

// 하위 메뉴 버튼 생성
function createMenuItem(text) {
  const button = document.createElement("button");

  button.className = "zeta-memory-menu-item";
  button.type = "button";
  button.textContent = text;

  return button;
}

// 기억 도우미 메뉴 생성
export function createMemoryMenu() {
  const container = document.createElement("div");

  container.id = "zeta-memory-menu";

  // 메인 버튼 생성
  const mainButton = createMemoryButton();

  // 모달 생성
  const dialog = document.createElement("dialog");

  dialog.className = "zeta-memory-menu-dialog";

  // 모달 외부 클릭 시 닫기 허용
  dialog.setAttribute("closedby", "any");

  // 모달 제목
  const title = document.createElement("h3");

  title.textContent = "기억 도우미";

  /// 기능 버튼 생성
  const promptButton = createMenuItem("기억 생성 / 갱신");
  const saveButton = createMenuItem("기억 저장");
  const loadButton = createMenuItem("기억 불러오기");
  const manageButton = createMenuItem("기억 조회(수정/삭제)");
  const closeButton = createMenuItem("닫기");

  // 닫기 버튼 전용 클래스 추가
  closeButton.classList.add("zeta-memory-menu-close");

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

  dialog.className = "zeta-memory-editor-dialog";

  preview.className = "zeta-memory-editor-preview";

  buttonGroup.className = "zeta-memory-editor-button-group";

  // 버튼별 스타일 지정
  save.className = "zeta-memory-editor-primary";
  cancel.className = "zeta-memory-editor-cancel";
  edit.className = "zeta-memory-editor-primary";
  remove.className = "zeta-memory-editor-danger";

  save.textContent = "기억 저장 (기존 내용 덮어쓰기)";
  cancel.textContent = "취소";
  edit.textContent = "수정";
  remove.textContent = "삭제";

  // 삭제 확인용 요소 생성, 버튼 복사로
  const confirmDelete = remove.cloneNode(true);
  const cancelDelete = cancel.cloneNode(true);
  const deleteMessage = document.createElement("p");

  confirmDelete.textContent = "삭제 확정";

  // 삭제 버튼 왼쪽 정렬
  remove.classList.add("zeta-memory-editor-remove");

  cancelDelete.textContent = "취소";

  deleteMessage.className = "zeta-memory-editor-delete-message";
  deleteMessage.textContent = "현재 대화방의 기억을 정말 삭제하시겠습니까?";

  let originalMemory = "";

  // 조회 및 수정 상태 전환
  function setEditMode(isEditing) {
    preview.readOnly = !isEditing;

    if (isEditing) {
      // 수정 상태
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

// 사용자 안내 메시지 표시
export function showToast(message, parent = document.body) {
  const toast = document.createElement("div");

  toast.className = "zeta-memory-toast";
  toast.textContent = message;

  parent.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 2000);
}
