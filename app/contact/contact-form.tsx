"use client";

import { useActionState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { sendEnquiry, type ContactState } from "./actions";

const types = ["Commercial", "Music video", "YouTube", "Short-form", "Event", "Other"];
const budgets = ["Under £250", "£250–£500", "£500–£1,000", "£1,000+", "Not sure yet"];

const field =
  "w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-white placeholder:text-white/30 outline-none transition focus:border-rec/60 focus:bg-white/[0.05] focus:ring-4 focus:ring-rec/10";

function Label({ children, htmlFor }: { children: React.ReactNode; htmlFor: string }) {
  return (
    <label htmlFor={htmlFor} className="mb-2 block text-sm text-white/70">
      {children}
    </label>
  );
}

function Err({ msg }: { msg?: string }) {
  return (
    <AnimatePresence>
      {msg && (
        <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-1.5 text-sm text-rec">
          {msg}
        </motion.p>
      )}
    </AnimatePresence>
  );
}

export function ContactForm() {
  const [state, action, pending] = useActionState<ContactState, FormData>(sendEnquiry, { ok: false, message: "" });

  if (state.ok)
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="grid min-h-[420px] place-items-center rounded-3xl border border-white/10 bg-white/[0.03] p-10 text-center"
      >
        <div>
          <motion.div initial={{ scale: 0, rotate: -45 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring", stiffness: 260, damping: 15 }}>
            <CheckCircle2 className="mx-auto size-14 text-rec" />
          </motion.div>
          <p className="mt-6 text-2xl font-semibold text-white">Message sent</p>
          <p className="mt-2 text-white/60">{state.message}</p>
        </div>
      </motion.div>
    );

  return (
    <form action={action} className="space-y-5 rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-8" noValidate>
      <input type="text" name="company_website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="name">Name *</Label>
          <input id="name" name="name" className={field} placeholder="Your name" autoComplete="name" />
          <Err msg={state.errors?.name} />
        </div>
        <div>
          <Label htmlFor="email">Email *</Label>
          <input id="email" name="email" type="email" className={field} placeholder="you@company.com" autoComplete="email" />
          <Err msg={state.errors?.email} />
        </div>
      </div>

      <fieldset>
        <legend className="mb-2 text-sm text-white/70">What do you need?</legend>
        <div className="flex flex-wrap gap-2">
          {types.map((t) => (
            <label key={t} className="cursor-pointer">
              <input type="radio" name="type" value={t} className="peer sr-only" />
              <span className="block rounded-full border border-white/10 px-4 py-2 text-sm text-white/60 transition peer-checked:border-rec peer-checked:bg-rec peer-checked:text-black peer-focus-visible:ring-2 peer-focus-visible:ring-rec hover:border-white/30 hover:text-white">
                {t}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="budget">Budget</Label>
          <select id="budget" name="budget" className={`${field} appearance-none`} defaultValue="">
            <option value="" disabled>
              Choose a range
            </option>
            {budgets.map((b) => (
              <option key={b} className="bg-neutral-900">
                {b}
              </option>
            ))}
          </select>
        </div>
        <div>
          <Label htmlFor="deadline">Deadline</Label>
          <input id="deadline" name="deadline" type="date" className={`${field} [color-scheme:dark]`} />
        </div>
      </div>

      <div>
        <Label htmlFor="footage">Footage or reference links</Label>
        <input id="footage" name="footage" className={field} placeholder="Drive / Dropbox / YouTube links (optional)" />
      </div>

      <div>
        <Label htmlFor="message">Tell me about the project *</Label>
        <textarea id="message" name="message" rows={5} className={`${field} resize-none`} placeholder="What's it for, how long should it be, any style you love…" />
        <Err msg={state.errors?.message} />
      </div>

      {state.message && !state.errors && <p className="rounded-xl border border-rec/30 bg-rec/10 px-4 py-3 text-sm text-white/80">{state.message}</p>}

      <button
        disabled={pending}
        className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-rec px-7 py-3.5 font-medium text-black transition hover:brightness-110 disabled:opacity-60 sm:w-auto"
      >
        {pending ? (
          <>
            <Loader2 className="size-4 animate-spin" /> Sending…
          </>
        ) : (
          <>
            Send message <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </>
        )}
      </button>
    </form>
  );
}
