import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { api } from "../../../lib/api";

export default function EditUser() {
  const router = useRouter();
  const { id } = router.query;

  const [username, setUsername] = useState("");
  const [fullName, setFullName] = useState("");
  const [role, setRole] = useState("staff");

  // 🔹 Load data user hanya setelah router siap & id ada
  useEffect(() => {
    if (!router.isReady || !id) return;

    const fetchUser = async () => {
      try {
        const res = await api.get(`/users/${id}`);
        const u = res.data.user || res.data; // pastikan sesuai response API kamu
        setUsername(u.username);
        setFullName(u.full_name);
        setRole(u.role);
      } catch (err) {
        console.error("Gagal load user:", err);
        alert("Tidak bisa load data user");
      }
    };

    fetchUser();
  }, [router.isReady, id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.put(`/users/${id}`, {
        username,
        full_name: fullName,
        role,
      });
      alert("User berhasil diupdate");
      router.push("/users");
    } catch (err) {
      console.error(err);
      alert("Gagal update user: " + (err.response?.data?.message || err.message));
    }
  };

  return (
    <div className="container mt-5">
      <h2>Edit User</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label>Username</label>
          <input
            type="text"
            className="form-control"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label>Full Name</label>
          <input
            type="text"
            className="form-control"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label>Role</label>
          <select
            className="form-select"
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            <option value="admin">Admin</option>
            <option value="staff">Staff</option>
          </select>
        </div>

        <button type="submit" className="btn btn-primary">
          Simpan
        </button>
      </form>
    </div>
  );
}
