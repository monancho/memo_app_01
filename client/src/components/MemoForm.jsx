import { useState } from "react";

export default function MemoForm({ onAddMemo, isSubmitting }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();

    const trimmedTitle = title.trim();
    const trimmedContent = content.trim();

    if (!trimmedTitle && !trimmedContent) {
      return;
    }

    try {
      await onAddMemo({
        title: trimmedTitle,
        content: trimmedContent,
      });

      setTitle("");
      setContent("");
    } catch {
      // 에러 메시지는 App.jsx에서 관리한다.
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl bg-white p-5 shadow-sm"
    >
      <div className="mb-4">
        <label
          htmlFor="memo-title"
          className="mb-2 block text-sm font-semibold text-slate-700"
        >
          제목
        </label>

        <input
          id="memo-title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="메모 제목을 입력하세요"
          className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-slate-500"
        />
      </div>

      <div className="mb-4">
        <label
          htmlFor="memo-content"
          className="mb-2 block text-sm font-semibold text-slate-700"
        >
          내용
        </label>

        <textarea
          id="memo-content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="메모 내용을 입력하세요"
          rows="4"
          className="w-full resize-none rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-slate-500"
        />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:bg-slate-400"
      >
        {isSubmitting ? "처리 중..." : "메모 추가"}
      </button>
    </form>
  );
}