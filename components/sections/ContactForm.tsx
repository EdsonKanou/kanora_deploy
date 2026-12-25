"use client";

import { useState } from "react";
import { SERVICES, SITE } from "@/data/content";

// Pas de serveur d'envoi : le formulaire prépare le message, le visiteur l'envoie
// lui-même depuis WhatsApp ou sa messagerie.
export default function ContactForm() {
  const [opened, setOpened] = useState("");

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (key: string) => String(data.get(key) ?? "").trim();
    const submitter = (e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    const text = `Bonjour KANORA,\n\n${get("message")}\n\nType de projet : ${get("type")}\nNom : ${get("name")}\nEmail : ${get("email")}`;

    if (submitter?.value === "email") {
      const subject = `Projet ${get("type")} - ${get("name")}`;
      window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
      setOpened("votre messagerie");
    } else {
      window.open(`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
      setOpened("WhatsApp");
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-6 rounded-3xl bg-surface p-6 sm:grid-cols-2 md:p-10">
      <h2 className="text-3xl sm:col-span-2">Votre projet</h2>

      <label className="grid gap-2 font-medium" htmlFor="name">
        Votre nom
        <input id="name" name="name" required autoComplete="name" className="field" />
      </label>
      <label className="grid gap-2 font-medium" htmlFor="email">
        Votre email
        <input id="email" name="email" type="email" required autoComplete="email" className="field" />
      </label>
      <label className="grid gap-2 font-medium sm:col-span-2" htmlFor="type">
        Type de projet
        <select id="type" name="type" className="field">
          {SERVICES.map((s) => <option key={s.id}>{s.title}</option>)}
          <option>Autre</option>
        </select>
      </label>
      <label className="grid gap-2 font-medium sm:col-span-2" htmlFor="message">
        Décrivez votre projet
        <textarea id="message" name="message" rows={6} required maxLength={1500} className="field" />
      </label>

      <div className="flex flex-wrap gap-3 sm:col-span-2">
        <button type="submit" value="whatsapp" className="min-h-12 cursor-pointer rounded-full bg-brand px-6 py-3 font-medium text-white transition-colors hover:bg-brand-deep">
          Continuer sur WhatsApp
        </button>
        <button type="submit" value="email" className="min-h-12 cursor-pointer rounded-full border-2 border-current px-6 py-3 font-medium transition-colors hover:bg-ink hover:text-ground">
          Continuer par email
        </button>
      </div>
      <p role="status" className="text-muted sm:col-span-2">
        {opened
          ? `Votre message est prêt dans ${opened}. Il ne reste qu'à l'envoyer.`
          : "Votre message s'ouvre prérempli : vous le relisez, puis vous l'envoyez."}
      </p>
    </form>
  );
}
