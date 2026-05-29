import { useEffect, useState } from "react";
import { db, auth } from "./firebase";
import { collection, getDocs } from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import { useAuth } from "./AuthContext";
import { signOut } from "firebase/auth";

export default function Home() {
  const [novels, setNovels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [genre, setGenre] = useState("Tất cả");
  const [genres, setGenres] = useState(["Tất cả"]);
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    const fetch = async () => {
      const snap = await getDocs(collection(db, "novels"));
      const list = snap.docs.map(d => ({ id: d.id, ...d.data() }));
      setNovels(list);
      const g = ["Tất cả", ...new Set(list.map(n => n.genre).filter(Boolean))];
      setGenres(g);
      setLoading(false);
    };
    fetch();
  }, []);

  const filtered = genre === "Tất cả" ? novels : novels.filter(n => n.genre === genre);

  if (loading) return <p style={{ padding: 20 }}>Đang tải...</p>;

  return (
    <div style={{ padding: 20 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
        <h1>📚 Danh sách truyện</h1>
        <div>
          {user ? (
            <>
              <button onClick={() => navigate("/library")} style={{ marginRight: 8 }}>❤️ Thư viện</button>
              <button onClick={() => signOut(auth)}>Đăng xuất</button>
            </>
          ) : (
            <button onClick={() => navigate("/login")}>Đăng nhập</button>
          )}
        </div>
      </div>

      <div style={{ marginBottom: 16 }}>
        {genres.map(g => (
          <button
            key={g}
            onClick={() => setGenre(g)}
            style={{
              marginRight: 8, marginBottom: 8, padding: "6px 12px",
              background: genre === g ? "#333" : "#eee",
              color: genre === g ? "white" : "black",
              border: "none", borderRadius: 20, cursor: "pointer"
            }}
          >
            {g}
          </button>
        ))}
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
        {filtered.map(n => (
          <div
            key={n.id}
            onClick={() => navigate(`/novel/${n.id}`)}
            style={{ width: 150, cursor: "pointer", border: "1px solid #ccc", borderRadius: 8, padding: 8 }}
          >
            {n.coverUrl
              ? <img src={n.coverUrl} style={{ width: "100%", height: 200, objectFit: "cover", borderRadius: 4 }} />
              : <div style={{ width: "100%", height: 200, background: "#eee", borderRadius: 4 }} />
            }
            <p style={{ fontWeight: "bold", marginTop: 8 }}>{n.title}</p>
            <p style={{ fontSize: 12, color: "#666" }}>{n.author}</p>
            <p style={{ fontSize: 11, color: "#999" }}>{n.genre}</p>
            <p style={{ fontSize: 11, color: "#999" }}>👁 {n.views || 0} lượt xem</p>
          </div>
        ))}
      </div>
    </div>
  );
}