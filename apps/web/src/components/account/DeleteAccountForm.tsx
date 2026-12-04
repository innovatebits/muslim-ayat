"use client";

import { useActionState, useEffect } from "react";
import { deleteAccountAction, type DeleteAccountState } from "@/app/actions/account";
import { DELETE_CONFIRMATION_WORD } from "@/lib/account-export";
import { clearOwnerOfflineData } from "@/lib/offline/repository";

const initialState: DeleteAccountState = { status: "idle" };

export function DeleteAccountForm({ ownerId }: Readonly<{ ownerId: string }>) {
  const [state, formAction, pending] = useActionState(deleteAccountAction, initialState);

  useEffect(() => {
    if (state.status !== "deleted") return;
    // The account is gone on the server; also remove this device's copy before leaving the page.
    clearOwnerOfflineData(ownerId)
      .catch(() => undefined)
      .finally(() => window.location.replace("/sign-in?notice=account-deleted"));
  }, [state.status, ownerId]);

  return (
    <form action={formAction} className="mt-4 space-y-4">
      {state.status === "error" && state.message ? (
        <p className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-900" role="alert">
          {state.message}
        </p>
      ) : null}
      {state.status === "deleted" ? (
        <p className="rounded-xl border border-[var(--line)] bg-white p-3 text-sm" role="status">
          Your account has been deleted. Redirecting…
        </p>
      ) : null}
      <label className="block text-sm font-medium text-[var(--ink)]" htmlFor="delete-confirmation">
        Type {DELETE_CONFIRMATION_WORD} to confirm
        <input
          autoComplete="off"
          className="mt-2 w-full max-w-xs rounded-xl border border-[var(--line)] bg-white px-3 py-2.5"
          id="delete-confirmation"
          name="confirmation"
          required
          spellCheck={false}
        />
      </label>
      <button
        className="rounded-full bg-red-700 px-5 py-2.5 text-sm font-medium text-white disabled:opacity-60"
        disabled={pending || state.status === "deleted"}
        type="submit"
      >
        {pending ? "Deleting…" : "Permanently delete my account"}
      </button>
    </form>
  );
}
