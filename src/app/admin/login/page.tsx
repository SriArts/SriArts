import Image from "next/image";
import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/admin-auth";
import LoginForm from "./LoginForm";

export default async function LoginPage() {
  if (await isAdmin()) redirect("/admin");
  return (
    <div className="adm-login">
      <div className="photo">
        <Image src="/images/products/peacock-royalty.webp" alt="" fill priority sizes="(max-width: 760px) 100vw, 55vw" />
      </div>
      <div className="side">
        <div className="adm-brand">
          <img src="/images/logo-mark.png" alt="" width={52} height={29} />
          <b>SriArts</b>
        </div>
        <h1>Log in to manage orders</h1>
        <LoginForm />
      </div>
    </div>
  );
}
