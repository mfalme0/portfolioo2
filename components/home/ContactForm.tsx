"use client";

import { useActionState } from "react";
import { submitContact } from "@/app/contact/action";
import { Button } from "@/components/ui/Button";

export function ContactForm() {
  const [state, formAction, isPending] = useActionState(submitContact, null);

  return (
    <form action={formAction} className="space-y-5" noValidate>
      {state?.success && (
        <div className="p-4 border-4 border-color-ink bg-color-panel text-color-panel-ink">
          {state.message}
        </div>
      )}
      {!state?.success && (
        <>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-ui-acid text-color-ink font-semibold mb-1">
                Name
              </label>
              <input
                name="name"
                className="w-full px-4 py-3 bg-color-bg border-4 border-color-ink text-color-ink focus:outline-none"
                aria-invalid={!!state?.errors?.name}
                required
              />
              {state?.errors?.name && (
                <p className="text-xs text-color-ink mt-1">{state.errors.name[0]}</p>
              )}
            </div>
            <div>
              <label className="block text-ui-acid text-color-ink font-semibold mb-1">
                Email
              </label>
              <input
                name="email"
                type="email"
                className="w-full px-4 py-3 bg-color-bg border-4 border-color-ink text-color-ink focus:outline-none"
                aria-invalid={!!state?.errors?.email}
                required
              />
              {state?.errors?.email && (
                <p className="text-xs text-color-ink mt-1">{state.errors.email[0]}</p>
              )}
            </div>
          </div>
          <div>
            <label className="block text-ui-acid text-color-ink font-semibold mb-1">
              I&rsquo;m interested in
            </label>
            <select
              name="type"
              className="w-full px-4 py-3 bg-color-bg border-4 border-color-ink text-color-ink focus:outline-none"
              aria-invalid={!!state?.errors?.type}
            >
              <option value="hire">Hire me (full-time)</option>
              <option value="work">Work with me (fractional/project)</option>
            </select>
            {state?.errors?.type && <p className="text-xs text-color-ink mt-1">{state.errors.type[0]}</p>}
          </div>
          <div>
            <label className="block text-ui-acid text-color-ink font-semibold mb-1">
              Message
            </label>
            <textarea
              name="message"
              rows={5}
              className="w-full px-4 py-3 bg-color-bg border-4 border-color-ink text-color-ink focus:outline-none"
              aria-invalid={!!state?.errors?.message}
              required
            ></textarea>
            {state?.errors?.message && (
              <p className="text-xs text-color-ink mt-1">{state.errors.message[0]}</p>
            )}
          </div>
          <Button variant="fill" disabled={isPending} className="w-full">
            {isPending ? "Sending&hellip;" : "Send message"}
          </Button>
          {state?.errors?.form && (
            <p className="text-xs text-color-ink">{state.errors.form[0]}</p>
          )}
        </>
      )}
    </form>
  );
}
