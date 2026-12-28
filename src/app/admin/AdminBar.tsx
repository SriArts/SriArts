import Link from "next/link";
import { logoutAction } from "./actions";

export default function AdminBar() {
  return (
    <header className="adm-bar">
      <Link href="/admin"><b>SriArts</b> Orders</Link>
      <nav>
        <Link href="/" target="_blank">View site</Link>
        <form action={logoutAction}><button>Log out</button></form>
      </nav>
    </header>
  );
}
