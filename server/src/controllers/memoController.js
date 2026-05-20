import { memos } from "../data/memos.js";

let nextId =
  memos.length > 0 ? Math.max(...memos.map((memo) => memo.id)) + 1 : 1;

export function getMemos(req, res) {
  res.status(200).json(memos);
}

export function createMemo(req, res) {
  const title = typeof req.body.title === "string" ? req.body.title : "";
  const content = typeof req.body.content === "string" ? req.body.content : "";

  const trimmedTitle = title.trim();
  const trimmedContent = content.trim();

  if (!trimmedTitle && !trimmedContent) {
    return res.status(400).json({
      message: "제목 또는 내용을 입력해주세요.",
    });
  }

  const newMemo = {
    id: nextId,
    title: trimmedTitle,
    content: trimmedContent,
    important: false,
    createdAt: new Date().toLocaleString("ko-KR"),
  };

  nextId += 1;

  memos.unshift(newMemo);

  res.status(201).json(newMemo);
}

export function toggleImportant(req, res) {
  const id = Number(req.params.id);

  const memo = memos.find((memo) => memo.id === id);

  if (!memo) {
    return res.status(404).json({
      message: "메모를 찾을 수 없습니다.",
    });
  }

  memo.important = !memo.important;

  res.status(200).json(memo);
}

export function deleteMemo(req, res) {
  const id = Number(req.params.id);

  const memoIndex = memos.findIndex((memo) => memo.id === id);

  if (memoIndex === -1) {
    return res.status(404).json({
      message: "메모를 찾을 수 없습니다.",
    });
  }

  const deletedMemo = memos.splice(memoIndex, 1)[0];

  res.status(200).json(deletedMemo);
}