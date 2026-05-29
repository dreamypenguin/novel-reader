import { useEffect, useState } from "react";
import { db } from "./firebase";
import { doc, getDoc } from "firebase/firestore";
import { useParams, useNavigate } from "react-router-dom";

export default function ReadChapter() {
  const { id, chapterId } = useParams();
  const [chapter, setChapter] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetch = async () => {
      const snap = await getDoc(doc(db, "novels", id, "chapters", chapterId));
      setChapter({ id: snap.id, ...snap.data() });
    };
    fetch();
  }, [id, chapterId]);

  if (!chapter) return <p style={{ padding: 20 }}>Đang tải...</p>;

  return (
    <div style={{ padding: 20, maxWidth: 700, margin: "0 auto" }}>
      <button onClick={() => navigate(`/novel/${id}`)}>← Quay lại</button>
      <h2 style={{ marginTop: 16 }}>Chương {chapter.order}: {chapter.title}</h2>
      <div style={{ lineHeight: 1.8, marginTop: 16, whiteSpace: "pre-wrap" }}>
        {chapter.content}
      </div>
    </div>
  );
}