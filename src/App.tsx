import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { createPost, deletePost, getDetails, getPosts, type Post } from "./postsApi";

type FormData = { title: string; body: string };
type ListPost = Post & { key: string; local?: boolean };

function message(error: unknown) {
  return error instanceof Error ? error.message : "Сталася помилка";
}

export default function App() {
  const { register, handleSubmit, reset, formState } = useForm<FormData>();
  const [posts, setPosts] = useState<ListPost[]>([]);
  const [selected, setSelected] = useState<ListPost | null>(null);
  const [details, setDetails] = useState<Awaited<ReturnType<typeof getDetails>>>();
  const [detailError, setDetailError] = useState("");
  const [loading, setLoading] = useState(false);
  const [deleting, setDeleting] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const deleted = useRef(new Set<number>());
  const busy = loading || !!deleting || formState.isSubmitting;

  useEffect(() => {
    if (!selected) return;
    const controller = new AbortController();
    getDetails(selected.id, controller.signal, selected.local ? selected : undefined)
      .then((result) => {
        if (!controller.signal.aborted) setDetails(result);
      })
      .catch((error: unknown) => {
        if (!controller.signal.aborted) setDetailError(message(error));
      });
    return () => controller.abort();
  }, [selected]);

  function select(post: ListPost | null) {
    if (selected?.key === post?.key) return;
    setSelected(post);
    setDetails(undefined);
    setDetailError("");
  }

  async function load() {
    setError("");
    setLoading(true);
    try {
      const records = await getPosts();
      setPosts((previous) => [
        ...previous.filter((post) => post.local),
        ...records.filter((post) => !deleted.current.has(post.id)).map((post) => ({ ...post, key: String(post.id) })),
      ]);
    } catch (error) {
      setError(message(error));
    } finally {
      setLoading(false);
    }
  }

  async function add(data: FormData) {
    setError("");
    setSuccess("");
    try {
      const post = await createPost(data.title.trim(), data.body.trim());
      setPosts((previous) => [{ ...post, key: crypto.randomUUID(), local: true }, ...previous]);
      setSuccess("Успішно створено пост з ID: " + post.id);
      reset();
    } catch (error) {
      setError(message(error));
    }
  }

  async function remove(post: ListPost) {
    setError("");
    setDeleting(post.key);
    try {
      await deletePost(post.id);
      if (!post.local) deleted.current.add(post.id);
      setPosts((previous) => previous.filter((item) => item.key !== post.key));
      if (selected?.key === post.key) select(null);
    } catch (error) {
      setError(message(error));
    } finally {
      setDeleting("");
    }
  }

  return (
    <div className="page-shell">
      <header className="card page-header"><h1 className="page-title">Панель керування блогом</h1></header>
      {error && <p role="alert" className="alert alert--error">{error}</p>}
      <main className="dashboard-grid">
        <div className="stack">
          <section className="card stack">
            <h2 className="section-title">Створити новий пост</h2>
            <form className="post-form" onSubmit={handleSubmit(add)} noValidate>
              <div className="form-field">
                <label htmlFor="post-title">Назва поста</label>
                <input id="post-title" {...register("title", { validate: (v) => v.trim().length >= 3 || "Введіть щонайменше 3 символи" })} />
                <p className="field-error">{formState.errors.title?.message}</p>
              </div>
              <div className="form-field">
                <label htmlFor="post-body">Текст поста</label>
                <textarea id="post-body" rows={4} {...register("body", { validate: (v) => v.trim().length >= 10 || "Введіть щонайменше 10 символів" })} />
                <p className="field-error">{formState.errors.body?.message}</p>
              </div>
              <button type="submit" className="btn-primary btn-full" disabled={busy}>
                {formState.isSubmitting ? "Публікація…" : "Опублікувати пост"}
              </button>
            </form>
            {success && <p role="status" className="alert alert--success">{success}</p>}
          </section>

          <section className="card stack">
            <div className="section-header">
              <h2 className="section-title">Список постів ({posts.length})</h2>
              <button type="button" className="btn-primary" disabled={busy} onClick={load}>Завантажити пости</button>
            </div>
            {loading && <div className="loading-box" role="status">Завантаження…<progress className="loading-bar" /></div>}
            {!loading && !posts.length && <p className="empty-state">Список постів порожній</p>}
            <ul className="posts-list">
              {posts.map((post) => (
                <li key={post.key} className={selected?.key === post.key ? "post-item post-item--selected" : "post-item"}>
                  <div className="post-item__content">
                    <span className="post-item__meta">Пост #{post.id} · Автор #{post.userId}</span>
                    <h3 className="post-item__title">{post.title}</h3>
                    <p className="post-item__excerpt">{post.body.slice(0, 120)}{post.body.length > 120 && "…"}</p>
                  </div>
                  <div className="post-item__actions">
                    <button type="button" className="btn-secondary" disabled={!!deleting} onClick={() => select(post)}>Деталі</button>
                    <button type="button" className="btn-danger" disabled={busy} onClick={() => remove(post)}>
                      {deleting === post.key ? "Видалення…" : "Видалити"}
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </div>
        <aside className="card stack">
          <h2 className="section-title">Деталі поста та автор</h2>
          {!selected && <p className="empty-state">Оберіть пост у списку</p>}
          {selected && !details && !detailError && <p role="status">Завантаження деталей…</p>}
          {detailError && <p role="alert" className="alert alert--error">{detailError}</p>}
          {details && (
            <article className="details-card">
              <h3 className="details-card__title">{details.post.title}</h3>
              <p className="details-card__body">{details.post.body}</p>
              <div className="author-box">
                <p className="author-box__label">Автор</p>
                <p className="author-box__info">{details.author.name} · <a href={"mailto:" + details.author.email}>{details.author.email}</a></p>
              </div>
            </article>
          )}
        </aside>
      </main>
    </div>
  );
}
