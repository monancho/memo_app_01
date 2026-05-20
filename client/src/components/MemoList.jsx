import MemoItem from "./MemoItem.jsx";

export default function MemoList({
  memos,
  showImportantOnly,
  onToggleImportant,
  onDeleteMemo,
  isBusy,
}) {
  if (memos.length === 0) {
    return (
      <section className="rounded-2xl bg-white px-5 py-10 text-center shadow-sm">
        <p className="text-sm text-slate-500">
          {showImportantOnly
            ? "중요 메모가 없습니다."
            : "등록된 메모가 없습니다."}
        </p>
      </section>
    );
  }

  return (
    <section className="space-y-3">
      {memos.map((memo) => (
        <MemoItem
          key={memo.id}
          memo={memo}
          onToggleImportant={onToggleImportant}
          onDeleteMemo={onDeleteMemo}
          isBusy={isBusy}
        />
      ))}
    </section>
  );
}