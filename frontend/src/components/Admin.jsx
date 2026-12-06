import { useCallback, useEffect, useState } from "react";
import { ArrowLeft, Lock, RefreshCw, Trash2, MailOpen, Mail } from "lucide-react";
import { request } from "../api.js";

const KEY = "portfolioAdminKey";

export default function Admin() {
  const [key, setKey] = useState(() => {
    try {
      return sessionStorage.getItem(KEY) || "";
    } catch {
      return "";
    }
  });
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const headers = useCallback(() => ({ "x-admin-key": key }), [key]);

  const load = useCallback(async () => {
    if (!key) return;
    setLoading(true);
    setError("");
    try {
      const data = await request("/admin/messages", { headers: headers() });
      setMessages(data.messages || []);
    } catch (err) {
      setError(err.status === 401 ? "Wrong admin key." : err.message);
      if (err.status === 401) logout();
    } finally {
      setLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  useEffect(() => {
    load();
  }, [load]);

  const login = (e) => {
    e.preventDefault();
    const k = input.trim();
    if (!k) return;
    try {
      sessionStorage.setItem(KEY, k);
    } catch {
      /* ignore */
    }
    setKey(k);
    setInput("");
  };

  function logout() {
    try {
      sessionStorage.removeItem(KEY);
    } catch {
      /* ignore */
    }
    setKey("");
    setMessages([]);
  }

  const toggleRead = async (m) => {
    try {
      await request(`/admin/messages/${m.id}/read`, {
        method: "PATCH",
        headers: headers(),
        body: JSON.stringify({ is_read: !m.is_read }),
      });
      setMessages((list) => list.map((x) => (x.id === m.id ? { ...x, is_read: x.is_read ? 0 : 1 } : x)));
    } catch (err) {
      setError(err.message);
    }
  };

  const remove = async (m) => {
    if (!window.confirm("Delete this message?")) return;
    try {
      await request(`/admin/messages/${m.id}`, { method: "DELETE", headers: headers() });
      setMessages((list) => list.filter((x) => x.id !== m.id));
    } catch (err) {
      setError(err.message);
    }
  };

  const unread = messages.filter((m) => !m.is_read).length;

  return (
    <main className="admin-page">
      <div className="admin-top">
        <a className="btn ghost" href="#">
          <ArrowLeft size={16} /> Back to site
        </a>
        {key && (
          <div className="admin-actions">
            <button className="btn ghost" onClick={load} disabled={loading}>
              <RefreshCw size={16} /> Refresh
            </button>
            <button className="btn ghost" onClick={logout}>
              Lock
            </button>
          </div>
        )}
      </div>

      {!key ? (
        <form className="admin-login glass" onSubmit={login}>
          <span className="ic big"><Lock size={22} /></span>
          <h2>Admin area</h2>
          <p>Enter your admin key to read the messages people sent you.</p>
          <input type="password" value={input} onChange={(e) => setInput(e.target.value)} placeholder="Admin key" autoFocus />
          <button className="btn primary" type="submit">Open messages</button>
          {error && <p className="form-note error">{error}</p>}
        </form>
      ) : (
        <section className="admin-list">
          <h2>
            Messages <span className="count">{messages.length}</span>
            {unread > 0 && <span className="count new">{unread} new</span>}
          </h2>
          {error && <p className="form-note error">{error}</p>}
          {!loading && messages.length === 0 && !error && (
            <p className="empty glass">No messages yet.</p>
          )}
          {messages.map((m) => (
            <article key={m.id} className={`msg glass ${m.is_read ? "" : "unread"}`}>
              <header>
                <div>
                  <b>{m.name}</b>
                  <a href={`mailto:${m.email}`}>{m.email}</a>
                </div>
                <time>{new Date(m.created_at).toLocaleString()}</time>
              </header>
              <p>{m.message}</p>
              <footer>
                <button className="btn ghost sm" onClick={() => toggleRead(m)}>
                  {m.is_read ? <Mail size={14} /> : <MailOpen size={14} />}
                  {m.is_read ? "Mark unread" : "Mark read"}
                </button>
                <button className="btn ghost sm danger" onClick={() => remove(m)}>
                  <Trash2 size={14} /> Delete
                </button>
              </footer>
            </article>
          ))}
        </section>
      )}
    </main>
  );
}
