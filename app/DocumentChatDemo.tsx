"use client";

import { BookOpen, Bot, Check, Send } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const questions = {
  hu: [
    {
      question: "Jóváhagyható a 240 000 Ft-os számla?",
      answer:
        "Még nem. 200 000 Ft felett vezetői jóváhagyás kell, de előbb a megrendelőnek igazolnia kell a teljesítést. Az igazolás hiányzik a mintaügyből.",
      sources: [
        [
          "Jóváhagyási rend · 3. pont",
          "A 200 000 Ft feletti számlákat a területvezető hagyja jóvá.",
        ],
        [
          "Számlafeldolgozás · 2. pont",
          "A megrendelő visszaigazolása nélkül a számla nem küldhető jóváhagyásra.",
        ],
      ],
    },
    {
      question: "Mi a teendő a 18 000 Ft eltéréssel?",
      answer:
        "A megrendelésen 222 000 Ft szerepel. Tedd függőbe a számlát, és kérd meg a beszerzőt, hogy egyeztesse a különbözetet a beszállítóval.",
      sources: [
        [
          "Minta megrendelés · PO-1042",
          "Megrendelt bruttó összeg: 222 000 Ft.",
        ],
        [
          "Számlafeldolgozás · 4. pont",
          "Áreltérésnél a pénzügy függőbe teszi a számlát és értesíti a beszerzőt.",
        ],
      ],
    },
  ],
  en: [
    {
      question: "Can I approve the HUF 240,000 invoice?",
      answer:
        "Not yet. Invoices over HUF 200,000 need a manager’s approval, and the requester first needs to confirm delivery. That confirmation is missing from this case.",
      sources: [
        [
          "Approval policy · §3",
          "The department manager approves invoices over HUF 200,000.",
        ],
        [
          "Invoice processing · §2",
          "The requester must confirm delivery before the invoice can be sent for approval.",
        ],
      ],
    },
    {
      question: "What do I do about the HUF 18,000 difference?",
      answer:
        "The purchase order shows HUF 222,000. Put the invoice on hold and ask the buyer to reconcile the difference with the supplier.",
      sources: [
        [
          "Sample purchase order · PO-1042",
          "Total including tax: HUF 222,000.",
        ],
        [
          "Invoice processing · §4",
          "If the amounts differ, Finance places the invoice on hold and notifies the buyer.",
        ],
      ],
    },
  ],
};

export function DocumentChatDemo({ en }: { en: boolean }) {
  const [messages, setMessages] = useState<
    { index: number; answered: boolean }[]
  >([]);
  const scrollport = useRef<HTMLDivElement>(null);
  const prompts = questions[en ? "en" : "hu"];
  const waiting = messages.some((message) => !message.answered);
  const done = messages.length === prompts.length && !waiting;

  useEffect(() => {
    if (!waiting) return;

    const timer = window.setTimeout(() => {
      setMessages((previous) =>
        previous.map((message) =>
          message.answered ? message : { ...message, answered: true },
        ),
      );
    }, 420);

    return () => window.clearTimeout(timer);
  }, [waiting]);

  useEffect(() => {
    const thread = scrollport.current;
    if (thread && messages.length) thread.scrollTop = thread.scrollHeight;
  }, [messages]);

  function ask(index: number) {
    setMessages((previous) =>
      previous.some((message) => !message.answered || message.index === index)
        ? previous
        : [...previous, { index, answered: false }],
    );
  }

  return (
    <article className="min-w-0 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <header className="flex items-center gap-3 border-b border-slate-200 bg-white px-4 py-3.5 sm:px-6">
        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#dbe9ef] text-[#29495e]">
          <Bot className="size-5" aria-hidden="true" />
        </span>
        <div>
          <p className="text-sm font-bold text-slate-900">
            {en ? "Document assistant (RAG)" : "Dokumentumasszisztens (RAG)"}
          </p>
          <p className="mt-0.5 text-xs text-slate-600">
            {en
              ? "Sample answers based on document excerpts"
              : "Mintaválaszok dokumentumrészletek alapján"}
          </p>
        </div>
      </header>

      <div
        ref={scrollport}
        role="log"
        aria-label={en ? "Conversation" : "Beszélgetés"}
        tabIndex={0}
        className="min-h-40 max-h-[min(25rem,58dvh)] overflow-y-auto overscroll-contain bg-slate-50 p-4 text-sm leading-6 text-slate-900 focus-visible:outline-offset-[-2px] sm:p-6"
      >
        <div className="flex items-end gap-2">
          <span className="grid size-7 shrink-0 place-items-center rounded-full bg-[#dbe9ef] text-[#29495e]">
            <Bot className="size-4" aria-hidden="true" />
          </span>
          <p className="max-w-[min(90%,31rem)] rounded-2xl rounded-bl-sm border border-slate-200 bg-white px-3.5 py-2.5">
            {en
              ? "Hi! I have the supplier invoice and purchase order. What would you like me to check?"
              : "Szia! Itt van előttem a beszállítói számla és a megrendelés. Mit nézzek meg rajta?"}
          </p>
        </div>
        {messages.map(({ index, answered }) => {
          const { question, answer, sources } = prompts[index];

          return (
            <div key={index} className="mt-4 grid gap-3">
              <p className="max-w-[min(90%,31rem)] justify-self-end rounded-2xl rounded-br-sm bg-[#355a72] px-3.5 py-2.5 font-medium text-white">
                <span className="sr-only">{en ? "You. " : "Te. "}</span>
                {question}
              </p>
              <div className="flex items-end gap-2">
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-[#dbe9ef] text-[#29495e]">
                  <Bot className="size-4" aria-hidden="true" />
                </span>
                <div className="min-w-0 max-w-[31rem] rounded-2xl rounded-bl-sm border border-slate-200 bg-white px-3.5 py-2.5">
                  {answered ? (
                    <>
                      <p>
                        <span className="sr-only">
                          {en ? "Assistant. " : "Asszisztens. "}
                        </span>
                        {answer}
                      </p>
                      <details className="mt-2 border-t border-slate-200 pt-1.5 text-xs leading-5 text-slate-600">
                        <summary className="flex min-h-8 cursor-pointer list-none items-center gap-1.5 font-semibold marker:hidden">
                          <BookOpen
                            className="size-3.5 shrink-0"
                            aria-hidden="true"
                          />
                          {en
                            ? "View 2 sample sources"
                            : "2 mintaforrás megtekintése"}
                        </summary>
                        <ul className="space-y-2 pb-1">
                          {sources.map(([source, excerpt]) => (
                            <li key={source}>
                              <p className="font-semibold">{source}</p>
                              <p>{excerpt}</p>
                            </li>
                          ))}
                        </ul>
                      </details>
                    </>
                  ) : (
                    <p className="text-slate-600">
                      {en
                        ? "Checking the sample documents…"
                        : "Megnézem a mintadokumentumokat…"}
                    </p>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="border-t border-slate-200 bg-white px-4 py-3.5 sm:px-6">
        <fieldset
          disabled={done || waiting}
          className="flex min-w-0 flex-wrap gap-2"
        >
          <legend className="mb-2 text-xs font-semibold text-slate-600">
            {done
              ? en
                ? "Both questions sent"
                : "Mindkét kérdést elküldted"
              : en
                ? "Choose a message to send"
                : "Válassz egy elküldhető üzenetet"}
          </legend>
          {prompts.map(({ question }, index) => {
            const used = messages.some((message) => message.index === index);
            const Icon = used ? Check : Send;

            return (
              <button
                type="button"
                key={question}
                disabled={used}
                onClick={() => ask(index)}
                className="inline-flex min-h-11 max-w-full items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-2 text-left text-xs font-semibold text-slate-900 enabled:hover:border-current disabled:text-slate-500"
              >
                <Icon className="size-3.5 shrink-0" aria-hidden="true" />
                {question}
                {used && (
                  <span className="sr-only">
                    {en ? " (already sent)" : " (már elküldve)"}
                  </span>
                )}
              </button>
            );
          })}
        </fieldset>
      </div>
    </article>
  );
}
