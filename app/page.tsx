"use client";

import { Link } from "@heroui/link";
import { Snippet } from "@heroui/snippet";
import { Code } from "@heroui/code";
import { button as buttonStyles } from "@heroui/theme";

import { siteConfig } from "@/config/site";
import { title, subtitle } from "@/components/primitives";
import { GoogleLogin } from "@react-oauth/google";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  return (
    <section className="flex flex-col items-center justify-center gap-4 py-8 md:py-10">
      <div className="inline-block max-w-xl text-center justify-center">
        <span className={title({ color: "violet" })}>RSVP&nbsp;</span>
        <span className={title()}>Points Checker </span>
        <div className={subtitle({ class: "mt-4" })}>
          Check your points, stay eligible, and avoid surprises
        </div>
      </div>

      <div className="flex gap-3">
        <GoogleLogin
          onSuccess={(credentialResponse) => {
            console.log(credentialResponse);
            if (!credentialResponse.credential) return;
            sessionStorage.setItem(
              "google_id_token",
              credentialResponse.credential,
            );
            window.dispatchEvent(new Event("auth-changed"));
            router.push("/points");
          }}
          onError={() => {
            console.log("Login Failed");
          }}
        />
      </div>

      {/* <div className="mt-8">
        <Snippet hideCopyButton hideSymbol variant="bordered">
          <span>
            Get started by editing <Code color="primary">app/page.tsx</Code>
          </span>
        </Snippet>
      </div> */}
    </section>
  );
}
