"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { createElement, type ReactNode } from "react";
import { loginHref, useSession } from "./session";
import { formatNumber, userLabel } from "@/lib/format";

const SIDE_PAGE = "nav:scpper";

const NAV = [
  { href: "/", label: "云币" },
  { href: "/stock", label: "指数" },
  { href: "/gacha", label: "抽卡" },
  { href: "/tasks", label: "任务" },
  { href: "/rank", label: "财富榜" },
  { href: "/me/coins", label: "收支" },
];

function active(pathname: string, href: string): boolean {
  const path = pathname.replace(/\/$/, "") || "/";
  if (href === "/") return path === "/";
  return path === href || path.startsWith(href + "/");
}

function Who() {
  const { user, loading } = useSession();
  if (loading) return null;
  if (!user) {
    return (
      <a className="login" href={loginHref()}>
        登录
      </a>
    );
  }
  return (
    <>
      <span className="name">{userLabel(user)}</span>
      <span>
        <b>{formatNumber(user.coins)}</b> 云币
      </span>
    </>
  );
}

export function Shell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { user } = useSession();
  const admin = user?.role === "admin";
  const items = admin ? [...NAV, { href: "/admin", label: "管理" }] : NAV;

  return createElement(
    "pwikit-site-frame",
    { side: SIDE_PAGE },
    <header className="topbar" slot="fallback">
      <div className="topbar-in">
        <nav className="topbar-tabs">
          {items.map((item) => (
            <Link key={item.href} href={item.href} className={active(pathname, item.href) ? "on" : ""}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="topbar-who">
          <Who />
        </div>
      </div>
    </header>,
    <main>{children}</main>,
    <footer className="foot">
      {admin ? (
        <>
          <Link href="/admin">管理后台</Link>{" "}
        </>
      ) : null}
      ©2026 由Kakushi制作
    </footer>,
  );
}
