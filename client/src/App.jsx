import { useEffect, useState } from "react";
import {
  getMemos,
  createMemo,
  toggleImportant,
  deleteMemo,
} from "./api/memoApi.js";
import Header from "./components/Header.jsx";
import MemoForm from "./components/MemoForm.jsx";
import MemoToolbar from "./components/MemoToolbar.jsx";
import MemoList from "./components/MemoList.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  const [memos, setMemos] = useState([]);
  const [showImportantOnly, setShowImportantOnly] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadMemos();
  }, []);

  async function loadMemos() {
    try {
      setLoading(true);
      setError(null);

      const data = await getMemos();

      setMemos(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleAddMemo(memo) {
    try {
      setLoading(true);
      setError(null);

      const newMemo = await createMemo(memo);

      setMemos((prevMemos) => [newMemo, ...prevMemos]);
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }

  async function handleToggleImportant(id) {
    try {
      setLoading(true);
      setError(null);

      const updatedMemo = await toggleImportant(id);

      setMemos((prevMemos) =>
        prevMemos.map((memo) =>
          memo.id === updatedMemo.id ? updatedMemo : memo
        )
      );
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleDeleteMemo(id) {
    try {
      setLoading(true);
      setError(null);

      const deletedMemo = await deleteMemo(id);

      setMemos((prevMemos) =>
        prevMemos.filter((memo) => memo.id !== deletedMemo.id)
      );
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  function handleToggleFilter() {
    setShowImportantOnly((prevValue) => !prevValue);
  }

  const filteredMemos = showImportantOnly
    ? memos.filter((memo) => memo.important)
    : memos;

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-6">
      <div className="mx-auto flex max-w-[480px] flex-col gap-4">
        <Header />

        <MemoForm onAddMemo={handleAddMemo} isSubmitting={loading} />

        <MemoToolbar
          showImportantOnly={showImportantOnly}
          onToggleFilter={handleToggleFilter}
        />

        {error && (
          <div className="rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm font-medium text-red-600">
            {error}
          </div>
        )}

        {loading && (
          <div className="rounded-2xl bg-white px-5 py-4 text-center text-sm text-slate-500 shadow-sm">
            처리 중입니다...
          </div>
        )}

        <MemoList
          memos={filteredMemos}
          showImportantOnly={showImportantOnly}
          onToggleImportant={handleToggleImportant}
          onDeleteMemo={handleDeleteMemo}
          isBusy={loading}
        />

        <Footer totalCount={memos.length} />
      </div>
    </div>
  );
}