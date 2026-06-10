"use client";

import { useState, useTransition } from "react";
import { updateAppointmentStatus } from "@/app/admin/actions";
import {
  STATUS_OPTIONS,
  STATUS_LABEL,
  STATUS_BADGE,
  type AppointmentStatus,
} from "@/lib/appointments";

export function StatusControl({
  id,
  status,
}: {
  id: string;
  status: AppointmentStatus;
}) {
  const [current, setCurrent] = useState<AppointmentStatus>(status);
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState(false);

  function onChange(e: React.ChangeEvent<HTMLSelectElement>) {
    const next = e.target.value as AppointmentStatus;
    const previous = current;
    setCurrent(next); // optimistic
    setError(false);
    startTransition(async () => {
      const res = await updateAppointmentStatus(id, next);
      if (!res.ok) {
        setCurrent(previous); // revert
        setError(true);
      }
    });
  }

  return (
    <div className="flex items-center gap-2">
      <span
        className={`hidden rounded-full px-2.5 py-1 text-xs font-semibold sm:inline ${STATUS_BADGE[current]}`}
      >
        {STATUS_LABEL[current]}
      </span>
      <select
        value={current}
        onChange={onChange}
        disabled={pending}
        aria-label="Change status"
        className={`cursor-pointer rounded-lg border px-2.5 py-1.5 text-sm transition-colors focus:border-brand-500 disabled:opacity-60 ${
          error ? "border-red-400" : "border-brand-200"
        }`}
      >
        {STATUS_OPTIONS.map((s) => (
          <option key={s} value={s}>
            {STATUS_LABEL[s]}
          </option>
        ))}
      </select>
    </div>
  );
}
