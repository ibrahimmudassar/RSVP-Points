"use client";

import React, { useMemo } from "react";
import { Card, CardHeader, CardBody } from "@heroui/card";
import { Chip } from "@heroui/chip";

type Row = Record<string, unknown>;

export type PointsData = {
  ok: boolean;
  email?: string;
  row: Row;
};

function toStr(v: unknown) {
  if (v == null) return "—";
  const s = String(v).trim();
  return s ? s : "—";
}

function isTrue(v: unknown) {
  return String(v).trim().toLowerCase() === "true";
}

export function MiniPointsDashboard({
  pointsData,
}: {
  pointsData: PointsData;
}) {
  const row = pointsData.row ?? {};

  const name = useMemo(() => {
    const first = toStr(row["First Name"]);
    const last = toStr(row["Last Name"]);
    const full =
      `${first === "—" ? "" : first} ${last === "—" ? "" : last}`.trim();
    return full || "Member";
  }, [row]);

  const email =
    pointsData.email ??
    (typeof row["Email"] === "string" ? row["Email"] : undefined);
  const cohort = toStr(row["Cohort"]);

  const active = isTrue(row["Is Active"]);
  const reqDone = isTrue(row["Requirement Completed"]);

  const fall = toStr(row["Fall Points"]);
  const spring = toStr(row["Spring Points"]);
  const total = toStr(row["Point Total"]);

  return (
    <Card className="w-full max-w-xl">
      <CardHeader className="flex flex-col items-start gap-2">
        <div className="text-lg font-semibold">{name}</div>
        <div className="text-sm opacity-70">{email ?? "—"}</div>

        <div className="flex flex-wrap gap-2">
          <Chip color={pointsData.ok ? "success" : "danger"} variant="flat">
            {pointsData.ok ? "Verified" : "Error"}
          </Chip>
          <Chip color={active ? "success" : "danger"} variant="flat">
            {active ? "Active" : "Inactive"}
          </Chip>
          <Chip color={reqDone ? "primary" : "warning"} variant="flat">
            {reqDone ? "Req Complete" : "Req Pending"}
          </Chip>
          <Chip variant="flat">Cohort {cohort}</Chip>
        </div>
      </CardHeader>

      <CardBody className="grid grid-cols-3 gap-3">
        <div className="rounded-xl border p-3">
          <div className="text-xs opacity-70">Fall</div>
          <div className="text-xl font-semibold">{fall}</div>
        </div>

        <div className="rounded-xl border p-3">
          <div className="text-xs opacity-70">Spring</div>
          <div className="text-xl font-semibold">{spring}</div>
        </div>

        <div className="rounded-xl border p-3">
          <div className="text-xs opacity-70">Total</div>
          <div className="text-xl font-semibold">{total}</div>
        </div>
      </CardBody>
    </Card>
  );
}
