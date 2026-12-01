import Link from "next/link";
import CurrentYear from "@/components/CurrentYear";
import { LEGAL, STORE, whatsappLink } from "@/data/config";
import { getSettings } from "@/data/store";

export default async function Footer() {
  const settings = await getSettings();
  return (
    <footer
      id="contacto"
      className="mt-8 border-t border-white/40 bg-white/25 backdrop-blur-sm"
    >
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 text-center md:grid-cols-4 md:px-8 md:text-left">
        <div>
          <p className="font-serif text-2xl text-[#2E2E2E]">Tesoria</p>
          <p className="mt-3 text-sm leading-relaxed text-[#2E2E2E]/70">
            Velas recargables y home deco artesanal. Hecho a mano con
            dedicación.
          </p>
        </div>

        <div>
          <p className="text-xs tracking-[0.18em] text-[#2E2E2E] uppercase">
            Contacto
          </p>
          <ul className="mt-3 space-y-2 text-sm text-[#2E2E2E]">
            <li>
              <a
                href={whatsappLink(
                  "¡Hola Tesoria! Quería hacerles una consulta.",
                  settings.whatsappNumber,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="underline-offset-2 hover:underline"
              >
                WhatsApp
              </a>
            </li>
            {settings.instagramUrl && (
              <li>
                <a
                  href={settings.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline-offset-2 hover:underline"
                >
                  Instagram
                </a>
              </li>
            )}
            {LEGAL.email && (
              <li>
                <a
                  href={`mailto:${LEGAL.email}`}
                  className="underline-offset-2 hover:underline"
                >
                  {LEGAL.email}
                </a>
              </li>
            )}
            <li className="text-[#2E2E2E]/70">Lusi y Jere</li>
          </ul>
        </div>

        <div>
          <p className="text-xs tracking-[0.18em] text-[#2E2E2E] uppercase">
            Atención
          </p>
          <p className="mt-3 text-sm leading-relaxed text-[#2E2E2E]">
            {settings.hours}
          </p>
          <p className="mt-2 text-sm text-[#2E2E2E]/70">
            {LEGAL.address ? `Retiro: ${LEGAL.address}` : "Argentina"}
          </p>
        </div>

        <div>
          <p className="text-xs tracking-[0.18em] text-[#2E2E2E] uppercase">
            Envíos y pagos
          </p>
          <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[#2E2E2E]">
            {settings.freeShippingFrom > 0 && (
              <li>
                Envío gratis superando los $
                {settings.freeShippingFrom.toLocaleString("es-AR")}
              </li>
            )}
            <li>
              {Math.round(STORE.cashDiscount * 100)}% OFF abonando en efectivo
              (no incluye transferencia)
            </li>
            <li className="text-[#2E2E2E]/70">
              Coordinamos el pago y el envío por WhatsApp
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/40">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-5 py-6 text-xs text-[#2E2E2E]/75 md:flex-row md:justify-between md:px-8">
          <nav
            aria-label="Políticas"
            className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2"
          >
            <Link
              href="/arrepentimiento"
              className="rounded-full border border-[#6E6353] px-4 py-2 tracking-[0.12em] text-[#6E6353] uppercase transition hover:bg-[#6E6353] hover:text-[#f4eee6]"
            >
              Botón de arrepentimiento
            </Link>
            <Link href="/cambios-y-devoluciones" className="underline-offset-2 hover:underline">
              Cambios y devoluciones
            </Link>
            <Link href="/privacidad" className="underline-offset-2 hover:underline">
              Privacidad
            </Link>
            <a
              href="https://www.argentina.gob.ar/node/249673"
              target="_blank"
              rel="noopener noreferrer"
              className="underline-offset-2 hover:underline"
            >
              Defensa de las y los Consumidores. Para reclamos ingrese aquí
            </a>
          </nav>
          {(LEGAL.businessName || LEGAL.cuit) && (
            <p className="text-center md:text-right">
              {LEGAL.businessName}
              {LEGAL.businessName && LEGAL.cuit ? " · " : ""}
              {LEGAL.cuit && `CUIT ${LEGAL.cuit}`}
            </p>
          )}
        </div>
        <p className="px-5 pb-5 text-center text-xs text-[#2E2E2E]/60">
          © <CurrentYear /> {STORE.name}. Todos los derechos
          reservados.
        </p>
      </div>
    </footer>
  );
}
