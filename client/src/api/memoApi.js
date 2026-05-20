const BASE_URL = "http://localhost:5000";

async function handleResponse(res, defaultErrorMessage) {
  if (res.ok) {
    return res.json();
  }

  let errorMessage = defaultErrorMessage;

  try {
    const errorData = await res.json();

    if (errorData.message) {
      errorMessage = errorData.message;
    }
  } catch {
    errorMessage = defaultErrorMessage;
  }

  throw new Error(errorMessage);
}

export async function getMemos() {
  const res = await fetch(`${BASE_URL}/memos`);

  return handleResponse(res, "메모 목록을 불러오지 못했습니다.");
}

export async function createMemo(memo) {
  const res = await fetch(`${BASE_URL}/memos`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(memo),
  });

  return handleResponse(res, "메모를 추가하지 못했습니다.");
}

export async function toggleImportant(id) {
  const res = await fetch(`${BASE_URL}/memos/${id}/important`, {
    method: "PATCH",
  });

  return handleResponse(res, "중요 상태를 변경하지 못했습니다.");
}

export async function deleteMemo(id) {
  const res = await fetch(`${BASE_URL}/memos/${id}`, {
    method: "DELETE",
  });

  return handleResponse(res, "메모를 삭제하지 못했습니다.");
}