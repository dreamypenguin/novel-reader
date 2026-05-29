import { useEffect, useState } from "react";
import { db } from "./firebase";
import { collection, getDocs } from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import { useAuth } from "./AuthContext";

export default function Library() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }
    const fetch = async () => {
      const snap = await getDocs(collection(db, "users", user.uid, "library"));
      setBooks(snap.docs.map(d => ({ id: d.id, ...d.data() })));
      setLoading(false);
    };
    fetch();
  }, [user]);

  if (loading) return <p style={{ padding: 20 }}>Đang tải...</p>;

  return (
    <div style={{ padding: 20 }}>
      <button onClick={() => navigate("/")}>← Quay lại</button>
      <h1>❤️ Thư viện của tôi</h1>
      {books.length === 0
        ? <p>Chưa có truyện nào trong thư viện.</p>
        : <div style={{ display: "flex", flexWrap: "wrap", gap: 16, marginTop: 16 }}>
            {books.map(b => (
              <div
                key={b.id}
                onClick={() => navigate(`/novel/${b.novelId}`)}
                style={{ width: 150, cursor: "pointer", border: "1px solid #ccc", borderRadius: 8, padding: 8 }}
              >
                {b.coverUrl
                  ? <img src={b.coverUrl} style={{ width: "100%", height: 200, objectFit: "cover", borderRadius: 4 }} />
                  : <div style={{ width: "100%", height: 200, background: "#eee", borderRadius: 4 }} />
                }
                <p style={{ fontWeight: "bold", marginTop: 8 }}>{b.title}</p>
              </div>
            ))}
          </div>
      }
    </div>
  );
}