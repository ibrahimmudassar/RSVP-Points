"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { addToast } from "@heroui/toast";
import { Spinner } from "@heroui/spinner";
import { MiniPointsDashboard } from "@/components/pointsViz";

export default function PointsPage() {
  const router = useRouter();
  const [idToken, setIdToken] = useState<string | null>(null);
  const [pointsData, setPointsData] = useState(null);

  useEffect(() => {
    const t = sessionStorage.getItem("google_id_token");
    if (!t) {
      router.replace("/");
    } else {
      setIdToken(t);
    }
  }, [router]);

  useEffect(() => {
    if (!idToken) return;

    const run = async () => {
      try {
        const res = await fetch(
          "https://sheet-points.royaldemocracy.workers.dev",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({ token: idToken }),
          },
        );

        if (!res.ok) {
          const text = await res.text();
          console.error("Worker error:", res.status, text);
          addToast({
            title: res.status,
            description: text,
            color: "danger",
          });
          return;
        }

        const data = await res.json();
        setPointsData(data);
        console.log("Points response:", data);
      } catch (err) {
        console.error("Network or parsing error:", err);
      }
    };

    run();
  }, [idToken]);

  return (
    <div>
      {pointsData ? (
        <MiniPointsDashboard pointsData={pointsData} />
      ) : (
        <>
          <Spinner
            size="lg"
            classNames={{ label: "text-foreground mt-4" }}
            variant="wave"
          />
        </>
      )}
    </div>
  );
}
