"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

import { HashIcon } from "@/components/ui/icons";

const MatchLookup = () => {
  const router = useRouter();
  const [value, setValue] = useState("");
  const id = value.trim();
  const valid = /^\d{6,}$/.test(id);

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (valid) router.push(`/matches/${id}`);
  };

  return (
    <form onSubmit={onSubmit} className="card flex flex-col gap-3 p-5 sm:flex-row sm:items-center">
      <label className="relative flex-1">
        <span className="sr-only">Match ID</span>
        <HashIcon className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-subtle" />
        <input
          inputMode="numeric"
          value={value}
          onChange={(e) => setValue(e.target.value.replace(/[^\d]/g, ""))}
          placeholder="Enter a match ID, e.g. 7812345678"
          className="input h-11 pl-9 font-mono"
        />
      </label>
      <button type="submit" className="btn-primary h-11 px-6" disabled={!valid}>
        Open match
      </button>
    </form>
  );
};

export default MatchLookup;
