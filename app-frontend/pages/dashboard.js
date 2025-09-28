import Link from "next/link";
import { logout } from "../lib/auth";
import { useRouter } from "next/router";

export default function Dashboard() {
  const router = useRouter();
  const handleLogout = () => {
    logout();
    router.push("/");
  };

  return (
    <div className="container mt-5">
      <h2>Dashboard</h2>
      <ul>
        <li><Link href="/users">Manajemen User</Link></li>
        <li><Link href="/employees">Manajemen Pegawai</Link></li>
      </ul>
            <button className="btn btn-danger mb-3" onClick={handleLogout}>Logout</button>
    </div>
  );
}
