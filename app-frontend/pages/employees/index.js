import { useEffect, useState } from "react";
import Link from "next/link";
import { api } from "../../lib/api";

export default function Employees() {
  const [employees, setEmployees] = useState([]);

  const loadEmployees = async () => {
    const res = await api.get("/employees");
    setEmployees(res.data.employees);
  };

  const deleteEmployee = async (id) => {
    if (confirm("Yakin hapus pegawai ini?")) {
      await api.delete(`/employees/${id}`);
      loadEmployees();
    }
  };

  useEffect(() => {
    loadEmployees();
  }, []);

  return (
    <div className="container mt-5">
      <h2>Manajemen Pegawai</h2>
      <Link href="/employees/add" className="btn btn-primary mb-3">Tambah Pegawai</Link>
      <table className="table table-bordered">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nama</th>
            <th>Email</th>
            <th>Telpon</th>
            <th>Jabatan</th>
            <th>Foto</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          {employees.map(e => (
            <tr key={e.id}>
              <td>{e.id}</td>
              <td>{e.name}</td>
              <td>{e.email}</td>
              <td>{e.phone}</td>
              <td>{e.position}</td>
              <td><img src={`http://localhost:4000/uploads/${e.photo}`} width="80" /></td>
              <td>
                <Link href={`/employees/edit/${e.id}`} className="btn btn-sm btn-warning me-2">Edit</Link>
                <button className="btn btn-sm btn-danger" onClick={() => deleteEmployee(e.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
