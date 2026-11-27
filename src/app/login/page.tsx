import type { Metadata } from "next";
import Image from "next/image";
import { Inbox, PackagePlus } from "lucide-react";
import { SignInForm } from "./sign-in-form";

export const metadata: Metadata = {
  title: "Sign in",
};

const features = [
  {
    icon: Inbox,
    title: "Receive online orders",
    text: "See new orders from the website, accept them and send them to the warehouse.",
  },
  {
    icon: PackagePlus,
    title: "Add and update products",
    text: "Add new products with photos, prices and stock, and keep the store up to date.",
  },
];

function Brand({ light = false }: { light?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <span className={`flex h-11 w-11 items-center justify-center rounded-xl ${light ? "bg-white" : "bg-surface"}`}>
        <Image src="/images/logo.png" alt="Chuan Hong Seng logo" width={34} height={34} priority />
      </span>
      <span className="flex flex-col leading-tight">
        <b className="text-[17px] font-bold">Chuan Hong Seng</b>
        <span className={`text-[12.5px] ${light ? "text-mint" : "text-muted"}`}>Admin console</span>
      </span>
    </div>
  );
}

export default function LoginPage() {
  return (
    <main className="grid min-h-svh lg:grid-cols-2">
      {/* Left: brand panel (large screens only). */}
      <section className="relative hidden flex-col overflow-hidden bg-[linear-gradient(160deg,#1F5C46_0%,#133B2D_100%)] px-14 py-12 text-white lg:flex">
        <Image src="/images/login-bg.jpg" alt="" fill priority sizes="50vw" className="object-cover" />
        <span
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(180deg,rgba(19,59,45,.62)_0%,rgba(19,59,45,.80)_45%,rgba(15,46,35,.94)_100%)]"
        />
        <div className="relative">
          <Brand light />
        </div>

        <div className="relative my-auto flex max-w-[440px] flex-col gap-7">
          <span className="inline-flex h-7 items-center self-start rounded-full bg-honey/15 px-3 text-[12.5px] font-semibold tracking-[0.3px] text-honey">
            STAFF ONLY
          </span>
          <h1 className="text-[40px] font-bold leading-[1.12] tracking-[-0.02em]">Run the online store from one place.</h1>
          <ul className="flex flex-col gap-5">
            {features.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10">
                  <Icon className="h-[19px] w-[19px] text-honey" strokeWidth={2} aria-hidden />
                </span>
                <span className="flex flex-col gap-[3px]">
                  <b className="text-[15px] font-semibold">{title}</b>
                  <span className="text-[13.5px] leading-normal text-mint">{text}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <span className="relative text-[12.5px] text-sage">© 2026 Chuan Hong Seng Pte Ltd · UEN 201712397N</span>
      </section>

      {/* Right: sign-in form. */}
      <section className="flex flex-col items-center justify-center gap-10 bg-white px-5 py-12 sm:px-8">
        <div className="w-full max-w-[400px] lg:hidden">
          <Brand />
        </div>
        <SignInForm storeUrl={process.env.NEXT_PUBLIC_STORE_URL ?? "http://localhost:3000"} />
      </section>
    </main>
  );
}
