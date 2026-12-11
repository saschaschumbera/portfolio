"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, MessageCircle, Search, X } from "lucide-react";
import { useLang } from "./LanguageProvider";
import { t } from "@/lib/translations";
import { projectRoutes } from "@/lib/projectStories";

export default function CommandPalette() {
  const { lang } = useLang();
  const de = lang === "de";
  const dialog = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");
  const entries: { href: string; label: string; searchable?: string }[] = [
    ...t[lang].nav.links.map(({ href, label }) => ({ href: `/${href}`, label })),
    { href: "/#assistant", label: de ? "Frag mich" : "Ask me" },
    ...projectRoutes.map(({ id }, index) => ({
      href: `/case-studies/${id}/`,
      label: t[lang].projects.featured[index].title,
      searchable: t[lang].projects.featured[index].subtitle,
    })),
  ];
  const normalize = (value: string) => value.toLocaleLowerCase(lang).normalize("NFD").replace(/\p{M}/gu, "");
  const words = normalize(query.trim()).split(/\s+/);
  const matches = entries.filter(({ label, searchable }) =>
    words.every((word) => normalize(`${label} ${searchable ?? ""}`).includes(word)));

  useEffect(() => {
    const show = () => {
      if (dialog.current?.open) return;
      window.dispatchEvent(new Event("chatbot:close"));
      setQuery("");
      dialog.current?.showModal();
    };
    const onKey = (event: KeyboardEvent) => {
      if (!(event.metaKey || event.ctrlKey) || event.key.toLowerCase() !== "k") return;
      event.preventDefault();
      if (dialog.current?.open) dialog.current.close();
      else show();
    };
    window.addEventListener("palette:open", show);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("palette:open", show);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  function ask() {
    dialog.current?.close();
    window.dispatchEvent(new CustomEvent("chatbot:open", { detail: query.trim() }));
  }

  return (
    <dialog ref={dialog} className="work-dialog command-palette" aria-label={de ? "Portfolio durchsuchen" : "Search portfolio"}
      onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
      <form className="command-search" onSubmit={(event) => {
        event.preventDefault();
        if (matches[0] && query.trim()) {
          dialog.current?.close();
          window.location.assign(matches[0].href);
        } else ask();
      }}>
        <Search size={20} aria-hidden="true" />
        <input autoFocus aria-label={de ? "Suchen oder fragen" : "Search or ask"} placeholder={de ? "Fallakte suchen oder Frage stellen …" : "Find a case file or ask a question …"} value={query} onChange={(event) => setQuery(event.target.value)} />
        <button type="button" aria-label={de ? "Suche schließen" : "Close search"} onClick={() => dialog.current?.close()}><X size={20} /></button>
      </form>
      <div className="command-results">
        {matches.map(({ href, label }) => (
          <a key={href} href={href} onClick={() => dialog.current?.close()}>{label}<ArrowUpRight size={15} aria-hidden="true" /></a>
        ))}
        <button type="button" onClick={ask}>
          <span>{query.trim() ? (de ? "Diese Frage an den Assistenten senden" : "Send this question to the assistant") : (de ? "Assistent öffnen" : "Open assistant")}</span>
          <MessageCircle size={16} aria-hidden="true" />
        </button>
      </div>
    </dialog>
  );
}
