export default function MemoToolbar({
  showImportantOnly,
  onToggleFilter,
}) {
  return (
    <section className="flex items-center justify-between rounded-2xl bg-white px-5 py-4 shadow-sm">
      <h2 className="text-base font-bold text-slate-900">메모 목록</h2>

      <label className="flex cursor-pointer items-center gap-2 text-sm text-slate-700">
        <input
          type="checkbox"
          checked={showImportantOnly}
          onChange={onToggleFilter}
          className="h-4 w-4 accent-slate-900"
        />
        중요 메모만 보기
      </label>
    </section>
  );
}