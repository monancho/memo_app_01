export default function MemoItem({
  memo,
  onToggleImportant,
  onDeleteMemo,
  isBusy,
}) {
  const starClassName = memo.important
    ? "text-yellow-400"
    : "text-slate-300";

  const cardClassName = memo.important
    ? "rounded-2xl border border-yellow-200 bg-yellow-50 p-5 shadow-sm"
    : "rounded-2xl border border-transparent bg-white p-5 shadow-sm";

  return (
    <article className={cardClassName}>
      <div className="mb-3 flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-start gap-3">
          <span className={`text-xl ${starClassName}`}>★</span>

          <div className="min-w-0">
            <h3 className="break-words text-base font-bold text-slate-900">
              {memo.title || "제목 없음"}
            </h3>

            <p className="mt-1 text-xs text-slate-500">{memo.createdAt}</p>
          </div>
        </div>
      </div>

      <p className="mb-4 whitespace-pre-wrap break-words text-sm leading-6 text-slate-700">
        {memo.content || "내용 없음"}
      </p>

      <div className="flex gap-2">
        <button
          type="button"
          disabled={isBusy}
          onClick={() => onToggleImportant(memo.id)}
          className={
            memo.important
              ? "flex-1 rounded-xl bg-yellow-400 px-3 py-2 text-sm font-semibold text-slate-900 transition hover:bg-yellow-300 disabled:cursor-not-allowed disabled:opacity-60"
              : "flex-1 rounded-xl bg-slate-100 px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-200 disabled:cursor-not-allowed disabled:opacity-60"
          }
        >
          {memo.important ? "중요 해제" : "중요"}
        </button>

        <button
          type="button"
          disabled={isBusy}
          onClick={() => onDeleteMemo(memo.id)}
          className="flex-1 rounded-xl bg-red-50 px-3 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-60"
        >
          삭제
        </button>
      </div>
    </article>
  );
}