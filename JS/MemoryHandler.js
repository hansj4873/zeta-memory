import { getLastChatText } from "./ChatReader.js";
import { appendChatMessage } from "./ChatWriter.js";
import { createMemoryPrompt, updateMemoryPrompt } from "./Prompt.js";
import { getRoomId } from "./ChatRoom.js";
import { saveMemory, getMemory, deleteMemory } from "./Storage.js";
import { createMemoryEditor, showToast } from "./UI.js";

// 저장된 기억 불러오기
export async function handleLoadMemory() {
  try {
    const roomId = await getRoomId();

    if (!roomId) {
      console.error("대화방 ID 조회 실패");
      return;
    }

    const memory = await getMemory(roomId);

    if (!memory?.trim()) {
      showToast("저장된 기억이 없습니다.");
      return;
    }

    appendChatMessage(memory);
  } catch (error) {
    console.error("기억 불러오기 실패:", error);
  }
}

// 마지막 채팅 내용 저장
export async function handleSaveMemory() {
  try {
    const roomId = await getRoomId();
    const text = getLastChatText();

    if (!roomId || !text?.trim()) {
      console.error("저장할 내용 또는 대화방 ID가 없습니다.");
      return;
    }

    const { dialog, preview, save } = createMemoryEditor();

    preview.value = text;

    preview.oninput = () => {
      preview.setCustomValidity(""); //경고 메시지 일단 끄기
    };

    save.onclick = async () => {
      try {
        const editedText = preview.value;

        if (!editedText.trim()) {
          //입력안하면
          preview.setCustomValidity("저장할 내용을 입력해주세요."); //경고메시지
          preview.reportValidity(); //띄우기
          return;
        }

        await saveMemory(roomId, editedText);
        dialog.close();
        showToast("기억을 저장했습니다.");
      } catch (error) {
        console.error("기억 저장 실패:", error);
      }
    };
    document.body.appendChild(dialog);
    dialog.showModal();
  } catch (error) {
    console.error("기억 추출 실패:", error);
  }
}

// 기억 생성 및 갱신 요청
export async function handleMemoryPrompt() {
  try {
    const roomId = await getRoomId();

    if (!roomId) {
      console.error("대화방 ID 조회 실패");
      return;
    }

    const memory = await getMemory(roomId);

    let prompt;

    if (memory?.trim()) {
      prompt = updateMemoryPrompt(memory);
    } else {
      prompt = createMemoryPrompt();
    }

    const result = appendChatMessage(prompt);

    if (!result) {
      console.error("기억 요청문 입력 실패");
    }
  } catch (error) {
    console.error("기억 요청문 생성 실패:", error);
  }
}

// 저장된 기억 조회, 수정 및 삭제
export async function handleManageMemory() {
  try {
    const roomId = await getRoomId();

    if (!roomId) {
      console.error("대화방 ID 조회 실패");
      return;
    }

    const memory = await getMemory(roomId);

    if (!memory?.trim()) {
      showToast("저장된 기억이 없습니다.");
      return;
    }

    const {
      dialog,
      preview,
      save,
      confirmDelete,
      cancelDelete,
      deleteMessage,
      setEditMode,
    } = createMemoryEditor("MANAGE");

    preview.value = memory;

    preview.oninput = () => {
      preview.setCustomValidity("");
    };

    // 수정 저장 이벤트
    save.onclick = async () => {
      try {
        const editedText = preview.value;

        if (!editedText.trim()) {
          preview.setCustomValidity("저장할 내용을 입력해주세요.");
          preview.reportValidity();
          return;
        }

        await saveMemory(roomId, editedText);

        setEditMode(false);
        showToast("기억을 수정했습니다.", dialog);
      } catch (error) {
        console.error("기억 수정 실패:", error);
      }
    };

    // 삭제 확정 이벤트
    confirmDelete.onclick = async () => {
      try {
        confirmDelete.disabled = true;
        cancelDelete.disabled = true;

        const currentRoomId = await getRoomId();

        if (currentRoomId !== roomId) {
          deleteMessage.textContent =
            "대화방이 변경되었습니다. 다시 열어주세요.";
          return;
        }

        await deleteMemory(roomId);

        dialog.close();
        showToast("기억을 삭제했습니다.");
      } catch (error) {
        console.error("기억 삭제 실패:", error);
        deleteMessage.textContent = "기억 삭제에 실패했습니다.";
      } finally {
        confirmDelete.disabled = false;
        cancelDelete.disabled = false;
      }
    };

    document.body.appendChild(dialog);
    dialog.showModal();
  } catch (error) {
    console.error("기억 관리 실패:", error);
  }
}
