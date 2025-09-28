import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import api from "../../../lib/api"; // pastikan path betul

export default function EditEmployee() {
  const router = useRouter();
  const { id } = router.query;

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    position: "staff",
    photo: null,
  });

  // ambil data pegawai ketika halaman siap
  useEffect(() => {
    if (!router.isReady || !id) return;

    const fetchEmployee = async () => {
      try {
        const res = await api.get(`/employees/${id}`);
        const e = res.data.employee;
        setForm({
          name: e.name || "",
          email: e.email || "",
          phone: e.phone || "",
          position: e.position || "staff",
          photo: null, // reset supaya user bisa upload baru
        });
      } catch (err) {
        console.error("❌ Gagal load employee:", err);
        alert("Tidak bisa load data pegawai");
      }
    };

    fetchEmployee();
  }, [router.isReady, id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setForm({ ...form, photo: e.target.files[0] });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append("name", form.name);
      formData.append("email", form.email);
      formData.append("phone", form.phone);
      formData.append("position", form.position);
      if (form.photo) {
        formData.append("photo", form.photo);
      }

      console.log("📤 Data update:", [...formData.entries()]);

      await api.put(`/employees/${id}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      alert("Pegawai berhasil diperbarui");
      router.push("/employees");
    } catch (err) {
      console.error("❌ Gagal update:", err.response?.data || err.message);
      alert("Gagal update pegawai: " + (err.response?.data?.message || err.message));
    }
  };

  return (
    <div className="container mt-5">
      <h2>Edit Pegawai</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label>Nama</label>
          <input
            type="text"
            name="name"
            className="form-control"
            value={form.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label>Email</label>
          <input
            type="text"
            name="email"
            className="form-control"
            value={form.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label>Telpon</label>
          <input
            type="text"
            name="phone"
            className="form-control"
            value={form.phone}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label>Jabatan</label>
          <select
            name="position"
            className="form-select"
            value={form.position}
            onChange={handleChange}
          >
            <option value="staff">Staff</option>
            <option value="manager">Manager</option>
          </select>
        </div>

        <div className="mb-3">
          <label>Ganti Foto (opsional)</label>
          <input
            type="file"
            name="photo"
            className="form-control"
            accept="image/jpeg,image/jpg"
            onChange={handleFileChange}
          />
        </div>

        <button type="submit" className="btn btn-primary">
          Update
        </button>
      </form>
    </div>
  );
}
