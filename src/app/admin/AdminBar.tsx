import Link from "next/link";
import { logoutAction } from "./actions";

export default function AdminBar() {
  return (
    <header className="adm-bar">
      <b>SriArts</b>
      <nav>
        <Link href="/admin">Orders</Link>
        <Link href="/admin/settings">Settings</Link>
        <Link href="/" target="_blank">View site</Link>
        <form action={logoutAction}><button>Log out</button></form>
      </nav>
    </header>
  );
}
