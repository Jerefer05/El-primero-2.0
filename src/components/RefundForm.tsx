"use client";

import { FormEvent, useState } from "react";
import { whatsappLink } from "@/data/config";
import { useSiteSettings } from "@/context/SiteSettingsContext";
import { EMAIL_PATTERN } from "@/lib/order";

const inputClass =
  "w-full rounded-xl border border-[#2E2E2E]/15 bg-white/60 px-4 py-3 text-[#2E2E2E] outline-none transition placeholder:text-[#2E2E2E]/45 focus:border-[#2E2E2E]/45";

type Result = { code: string; notified: boolean; name: string; orderNumber: string };

export default function RefundForm() {
  const { whatsappNumber } = useSiteSettings();
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<Result | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSending(true);
    const data = Object.fromEntries(new FormData(event.currentTarget));
    try {
      const response = await fetch("/api/arrepentimiento", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = (await response.json()) as {
        code?: string;
        notified?: boolean;
        error?: string;
      };
      if (!response.ok || !json.code) {
        setError(json.error ?? "No se pudo enviar. Probá de nuevo.");
        return;
      }
      setResult({
        code: json.code,
        notified: json.notified === true,
        name: String(data.name ?? ""),
        orderNumber: String(data.orderNumber ?? ""),
      });
    } catch {
      setError("No se pudo enviar. Revisá tu conexión y probá de nuevo.");
    } finally {
      setSending(false);
    }
  }

  if (result) {
    const message = `Hola Tesoria, soy ${result.name}. Usé el botón de arrepentimiento${
      result.orderNumber ? ` por el pedido ${result.orderNumber}` : ""
    }. Mi código de trámite es ${result.code}.`;
    return (
      <div className="mx-auto max-w-xl rounded-3xl border border-white/50 bg-white/40 p-8 text-center shadow-whisper backdrop-blur-sm sm:p-10">
        <p className="text-xs tracking-[0.18em] text-[#2E2E2E]/70 uppercase">
          Solicitud recibida
        </p>
        <p className="mt-4 text-sm text-[#2E2E2E]/80">
          Tu código de trámite es
        </p>
        <p className="mt-2 font-serif text-3xl tracking-wide text-[#6E6353] select-all">
          {result.code}
        </p>
        <p className="mt-5 text-sm leading-7 text-[#2E2E2E]/80">
          Guardalo (podés sacarle una captura). Te vamos a escribir para
          coordinar la devolución del producto y el reintegro del dinero. El
          envío de vuelta corre por nuestra cuenta.
        </p>
        {!result.notified && (
          <p className="mt-4 rounded-xl bg-[#6E6353]/10 px-4 py-3 text-sm text-[#2E2E2E]">
            Para asegurarnos de que nos llegue, mandanos también este código
            por WhatsApp con el botón de abajo.
          </p>
        )}
        <a
          href={whatsappLink(message, whatsappNumber)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-block rounded-full border border-[#6E6353] bg-[#6E6353] px-6 py-3 text-sm tracking-[0.16em] text-[#f4eee6] uppercase transition hover:bg-transparent hover:text-[#6E6353]"
        >
          Enviar código por WhatsApp
        </a>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto max-w-xl space-y-5 rounded-3xl border border-white/50 bg-white/40 p-6 shadow-whisper backdrop-blur-sm sm:p-10"
    >
      <div className="space-y-2">
        <label htmlFor="name" className="text-sm">Nombre y apellido</label>
        <input id="name" name="name" required minLength={2} maxLength={100} autoComplete="name" className={inputClass} />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <label htmlFor="email" className="text-sm">Mail</label>
          <input id="email" name="email" type="email" required pattern={EMAIL_PATTERN} maxLength={120} autoComplete="email" className={inputClass} />
        </div>
        <div className="space-y-2">
          <label htmlFor="phone" className="text-sm">WhatsApp</label>
          <input id="phone" name="phone" type="tel" required maxLength={30} autoComplete="tel" className={inputClass} />
        </div>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <label htmlFor="orderNumber" className="text-sm">
            Número de pedido <span className="text-[#2E2E2E]/55">(si lo tenés)</span>
          </label>
          <input id="orderNumber" name="orderNumber" maxLength={40} placeholder="TES-..." className={inputClass} />
        </div>
        <div className="space-y-2">
          <label htmlFor="purchaseDate" className="text-sm">Fecha de compra o de entrega</label>
          <input id="purchaseDate" name="purchaseDate" type="date" className={inputClass} />
        </div>
      </div>
      <div className="space-y-2">
        <label htmlFor="reason" className="text-sm">
          Comentario <span className="text-[#2E2E2E]/55">(opcional, no hace falta explicar el motivo)</span>
        </label>
        <textarea id="reason" name="reason" rows={3} maxLength={500} className={inputClass} />
      </div>
      {/* Campo trampa para bots: no se ve */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

      {error && (
        <p role="alert" className="text-sm text-[#9b3b2f]">{error}</p>
      )}

      <button
        type="submit"
        disabled={sending}
        className="w-full rounded-full border border-[#6E6353] bg-[#6E6353] px-6 py-3 text-sm tracking-[0.16em] text-[#f4eee6] uppercase transition hover:bg-transparent hover:text-[#6E6353] disabled:opacity-60"
      >
        {sending ? "Enviando..." : "Solicitar arrepentimiento"}
      </button>
    </form>
  );
}
