import { useEffect, useState } from "react";
import { db } from "./firebase";
import { doc, getDoc, collection, getDocs, setDoc, deleteDoc, updateDoc, increment } from "firebase/firestore";
import { useParams, useNavigate } from "react-router-dom";
import { useAuth } from "./AuthContext";

export default function NovelDetail() {
  const { id } = useParams();
  const [novel, setNovel] = useState(null);
  const [chapters, setChapters] = useState([]);
  const [liked, setLiked] = useState(false);
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    const fetch = async () => {
      const novelDoc = await getDoc(doc(db, "novels", id));
      setNovel({ id: novelDoc.id, ...novelDoc.data() });

      await updateDoc(doc(db, "novels", id), { views: increment(1) });

      const chapSnap = await getDocs(collection(db, "novels", id, "chapters"));
      const list = chapSnap.docs.map(d => ({ id: d.id, ...d.data() }));
      list.sort((a, b) => a.order - b.order);
      setChapters(list);

      if (user) {
        const likeDoc = await getDoc(doc(db, "users", user.uid, "library", id));
        setLiked(likeDoc.exists());
      }
    };
    fetch();
  }, [id, user]);

  const toggleLike = async () => {
    if (!user) return navigate("/login");
    const ref = doc(db, "users", user.uid, "library", id);
    if (liked) {
      await deleteDoc(ref);
      setLiked(false);
    } else {
      await setDoc(ref, { novelId: id, title: novel.title, coverUrl: novel.coverUrl || "", addedAt: new Date() });
      setLiked(true);
    }
  };

  if (!novel) return <p style={{ padding: 20 }}>Đang tải...</p>;

  return (
    <div style={{ padding: 20, maxWidth: 700, margin: "0 auto" }}>
      <button onClick={() => navigate("/")}>← Quay lại</button>
      <div style={{ display: "flex", gap: 20, marginTop: 16 }}>
        {novel.coverUrl && <img src={novel.coverUrl} style={{ width: 150, height: 200, objectFit: "cover", borderRadius: 8 }} />}
        <div>
          <h1>{novel.title}</h1>
          <p>Tác giả: <b>{novel.author}</b></p>
          <p>Editor: <b>{novel.editor}</b></p>
          <p>Thể loại: <b>{novel.genre}</b></p>
          <p>👁 {novel.views || 0} lượt xem</p>
          <button
            onClick={toggleLike}
            style={{ marginTop: 8, padding: "8px 16px", background: liked ? "#e74c3c" : "#eee", color: liked ? "white" : "black", border: "none", borderRadius: 8, cursor: "pointer" }}
          >
            {liked ? "❤️ Đã thêm thư viện" : "🤍 Thêm vào thư viện"}
          </button>
        </div>
      </div>
      <h2 style={{ marginTop: 24 }}>Danh sách chương</h2>
      {chapters.length === 0
        ? <p>Chưa có chương nào.</p>
        : chapters.map(c => (
          <div
            key={c.id}
            onClick={() => navigate(`/novel/${id}/chapter/${c.id}`)}
            style={{ padding: 10, borderBottom: "1px solid #eee", cursor: "pointer" }}
          >
            Chương {c.order}: {c.title}
          </div>
        ))
      }
    </div>
  );
}