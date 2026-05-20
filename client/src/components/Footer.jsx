export default function Footer({ totalCount }) {
  return (
    <footer className="pb-6 text-center text-sm text-slate-500">
      전체 메모 : {totalCount}개
    </footer>
  );
}