import { useState } from "react";
import { useRouter } from "next/router";
import api from "../../lib/api";

export default function AddEmployee() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: "",
    position: "staff",
    photo: null,
    email: "",
    phone: ""
  });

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
      console.log("Data dikirim:", [...formData.entries()]);

      await api.post("/employees", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      alert("Pegawai berhasil ditambahkan");
      router.push("/employees");
    } catch (err) {
      console.error("Gagal simpan:", err.response?.data || err.message);
      alert("Gagal menambahkan pegawai: " + (err.response?.data?.message || err.message));
    }
  };

  return (
    <div className="container mt-5">
      <h2>Tambah Pegawai</h2>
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
          <label>Foto (jpg/jpeg, max 300KB)</label>
          <input
            type="file"
            name="photo"
            className="form-control"
            accept="image/jpeg,image/jpg"
            onChange={handleFileChange}
          />
        </div>

        <button type="submit" className="btn btn-primary">
          Simpan
        </button>
      </form>
    </div>
  );
}
