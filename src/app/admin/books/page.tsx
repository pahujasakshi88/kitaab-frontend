"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { Pencil, Trash2, Plus, Search, X } from "lucide-react";
import { api } from "@/lib/api";
import { imageUrl } from "@/lib/image";
import SmartImg from "@/components/SmartImg";
import { ENDPOINTS, BookData } from "@/components/admin/BookForm";

export default function AdminBooksPage() {
  const [books, setBooks] = useState<BookData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [q, setQ] = useState("");
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [deleting, setDeleting] = useState(false);
  const [selectMode, setSelectMode] = useState(false);
  const headCheckRef = useRef<HTMLInputElement>(null);

  const load = async () => {
    try {
      const d = await api(ENDPOINTS.books);
      const list: BookData[] = Array.isArray(d) ? d : d.books || [];
      setBooks(list);
      // jo books ab exist nahi karti unko selection se hata do
      const ids = new Set(list.map((b) => b._id ?? ""));
      setSelected((prev) => new Set([...prev].filter((id) => ids.has(id))));
      setError("");
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const filtered = useMemo(() => {
    const s = q.toLowerCase();
    return books.filter(
      (b) =>
        b.title.toLowerCase().includes(s) || b.author.toLowerCase().includes(s),
    );
  }, [books, q]);

  // sirf wahi books jo abhi screen par dikh rahi hain aur selected hain
  const selectedIds = filtered
    .map((b) => b._id ?? "")
    .filter((id) => id !== "" && selected.has(id));
  const allSelected =
    filtered.length > 0 && selectedIds.length === filtered.length;
  const someSelected = selectedIds.length > 0 && !allSelected;

  useEffect(() => {
    if (headCheckRef.current) headCheckRef.current.indeterminate = someSelected;
  }, [someSelected]);

  const exitSelectMode = () => {
    setSelectMode(false);
    setSelected(new Set());
  };

  const toggleOne = (id: string) =>
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const toggleAll = () =>
    setSelected((prev) => {
      const next = new Set(prev);
      filtered.forEach((b) => {
        const id = b._id ?? "";
        if (!id) return;
        if (allSelected) next.delete(id);
        else next.add(id);
      });
      return next;
    });

  const remove = async (b: BookData) => {
    if (!confirm(`Delete "${b.title}"?`)) return;
    try {
      await api(`${ENDPOINTS.books}/${b._id}`, { method: "DELETE" });
      await load();
    } catch (e: any) {
      alert(e.message);
    }
  };

  const removeSelected = async () => {
    const n = selectedIds.length;
    if (n === 0) return;
    if (
      !confirm(
        `Delete ${n} selected book${n > 1 ? "s" : ""}? This cannot be undone.`,
      )
    )
      return;
    setDeleting(true);
    const results = await Promise.allSettled(
      selectedIds.map((id) =>
        api(`${ENDPOINTS.books}/${id}`, { method: "DELETE" }),
      ),
    );
    const failed = selectedIds.filter(
      (_, i) => results[i].status === "rejected",
    );
    setSelected(new Set(failed));
    await load();
    setDeleting(false);
    if (failed.length === 0) setSelectMode(false);
    if (failed.length > 0) {
      alert(
        `${failed.length} book${failed.length > 1 ? "s" : ""} could not be deleted.`,
      );
    }
  };

  const status = (stock: number) =>
    stock === 0
      ? { label: "Out of stock", cls: "bg-red-100 text-red-700" }
      : stock <= 5
        ? { label: "Low stock", cls: "bg-orange-100 text-orange-700" }
        : { label: "Active", cls: "bg-green-100 text-green-700" };

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-semibold">Books</h1>
        <div className="flex items-center gap-2">
          {!selectMode && (
            <button
              onClick={() => setSelectMode(true)}
              className="flex items-center gap-2 rounded-lg border border-red-300 bg-[color:var(--c-white)] px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50"
            >
              <Trash2 size={16} /> Delete
            </button>
          )}
          <Link
            href="/admin/books/new"
            className="flex items-center gap-2 rounded-lg bg-[#a8552a] px-4 py-2 text-sm font-medium text-white hover:bg-[#8f4623]"
          >
            <Plus size={16} /> Add New Book
          </Link>
        </div>
      </div>

      <div className="relative mb-4 max-w-sm">
        <Search
          size={16}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-[color:var(--c-20201d)]/50"
        />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search by title or author"
          className="w-full rounded-lg border border-[color:var(--c-20201d)]/10 bg-[color:var(--c-white)] py-2 pl-9 pr-3 text-sm outline-none focus:border-[color:var(--c-a8552a)]"
        />
      </div>

      {selectMode && (
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#a8552a]/30 bg-[#a8552a]/10 px-4 py-2.5">
          <span className="text-sm font-medium text-[#8f4623]">
            {selectedIds.length > 0
              ? `${selectedIds.length} selected`
              : "Select books to delete"}
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={exitSelectMode}
              disabled={deleting}
              className="flex items-center gap-1 rounded-lg px-3 py-1.5 text-sm text-[color:var(--c-20201d)]/70 hover:bg-black/5 disabled:opacity-50"
            >
              <X size={14} /> Cancel
            </button>
            <button
              onClick={removeSelected}
              disabled={deleting || selectedIds.length === 0}
              className="flex items-center gap-2 rounded-lg bg-red-600 px-4 py-1.5 text-sm font-medium text-white hover:bg-red-700 disabled:opacity-60"
            >
              <Trash2 size={14} />
              {deleting ? "Deleting..." : "Delete selected"}
            </button>
          </div>
        </div>
      )}

      {loading && <p>Loading...</p>}
      {error && <p className="text-red-600">{error}</p>}
      {!loading && !error && filtered.length === 0 && (
        <p className="text-[color:var(--c-20201d)]/60">No books found.</p>
      )}

      {filtered.length > 0 && (
        <div className="overflow-x-auto rounded-xl bg-[color:var(--c-white)] shadow-sm">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-[color:var(--c-20201d)]/10 text-[color:var(--c-20201d)]/60">
              <tr>
                {selectMode && (
                  <th className="w-10 px-4 py-3">
                    <input
                      ref={headCheckRef}
                      type="checkbox"
                      checked={allSelected}
                      onChange={toggleAll}
                      aria-label="Select all books"
                      className="h-4 w-4 cursor-pointer accent-[#a8552a]"
                    />
                  </th>
                )}
                {[
                  "Cover",
                  "Title",
                  "Author",
                  "Category",
                  "Price",
                  "Stock",
                  "Status",
                ].map((h) => (
                  <th key={h} className="px-4 py-3 font-medium">
                    {h}
                  </th>
                ))}
                <th className="px-4 py-3 text-right font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((b) => {
                const st = status(b.stock);
                const id = b._id ?? "";
                const isSel = selected.has(id);
                return (
                  <tr
                    key={id}
                    className={`border-b border-[color:var(--c-20201d)]/5 last:border-0 ${
                      isSel ? "bg-[#a8552a]/5" : ""
                    }`}
                  >
                    {selectMode && (
                      <td className="px-4 py-3">
                        <input
                          type="checkbox"
                          checked={isSel}
                          onChange={() => toggleOne(id)}
                          aria-label={`Select ${b.title}`}
                          className="h-4 w-4 cursor-pointer accent-[#a8552a]"
                        />
                      </td>
                    )}
                    <td className="px-4 py-3">
                      {b.image ? (
                        <SmartImg
                          src={imageUrl(b.image, 200)!}
                          alt={b.title}
                          className="h-14 w-10 rounded object-cover"
                        />
                      ) : (
                        <div className="h-14 w-10 rounded bg-[color:var(--c-f3eadc)]" />
                      )}
                    </td>
                    <td className="px-4 py-3 font-medium">{b.title}</td>
                    <td className="px-4 py-3">{b.author}</td>
                    <td className="px-4 py-3">
                      {typeof b.category === "object" ? b.category?.name : "-"}
                    </td>
                    <td className="px-4 py-3">₹{b.price}</td>
                    <td className="px-4 py-3">{b.stock}</td>
                    <td className="px-4 py-3">
                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-medium ${st.cls}`}
                      >
                        {st.label}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex justify-end gap-3">
                        <Link
                          href={`/admin/books/${id}/edit`}
                          className="text-[color:var(--c-20201d)]/60 hover:text-[#13233a]"
                          title="Edit"
                        >
                          <Pencil size={16} />
                        </Link>
                        <button
                          onClick={() => remove(b)}
                          className="text-red-500 hover:text-red-700"
                          title="Delete"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
