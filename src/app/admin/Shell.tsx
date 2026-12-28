import type { ReactNode } from "react";
import { logoutAction } from "./actions";
import Nav from "./Nav";
import { ICONS } from "./icons";

/** The menu around every admin page: a side menu on computers, a slim rail on tablets, a bottom bar on phones. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div className="adm-shell">
      <nav className="adm-nav" aria-label="Admin">
        <div className="adm-brand">
          <img src="/images/logo-mark.png" alt="" width={52} height={29} />
          <b>SriArts</b>
        </div>
        <Nav />
        <a className="away" href="/" target="_blank" rel="noopener">{ICONS.site}<span>View site</span></a>
        <form action={logoutAction}><button>{ICONS.logout}<span>Log out</span></button></form>
      </nav>
      <div className="adm-main">{children}</div>
    </div>
  );
}
