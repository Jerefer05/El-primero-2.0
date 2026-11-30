import type { Metadata } from "next";
import Link from "next/link";
import LegalPage, { LegalCard, LegalSection } from "@/components/LegalPage";
import RefundForm from "@/components/RefundForm";

export const metadata: Metadata = {
  title: "Botón de arrepentimiento | Tesoria",
  description:
    "Si compraste en Tesoria y te arrepentiste, podés cancelar la compra dentro de los 10 días corridos.",
};

export default function ArrepentimientoPage() {
  return (
    <LegalPage
      kicker="Defensa del consumidor"
      title="Botón de arrepentimiento"
      intro={
        <p>
          Si compraste en la web y te arrepentiste, tenés{" "}
          <strong>10 días corridos</strong> desde que recibiste el producto
          para cancelar la compra, sin explicar el motivo y sin costo. No hace
          falta registrarse.
        </p>
      }
    >
      <RefundForm />

      <div className="mt-12">
        <LegalCard>
          <LegalSection title="¿Cómo sigue?">
            <ol className="list-decimal space-y-2 pl-5">
              <li>
                Al enviar el formulario te mostramos en el momento tu{" "}
                <strong>código de trámite</strong>.
              </li>
              <li>
                Te escribimos por WhatsApp o mail para coordinar la devolución.
                El envío de vuelta lo pagamos nosotros.
              </li>
              <li>
                El producto tiene que volver sin usar, en las mismas
                condiciones en que lo recibiste.
              </li>
              <li>
                Cuando lo recibimos, te devolvemos el dinero por el mismo medio
                con el que pagaste.
              </li>
            </ol>
          </LegalSection>
          <LegalSection title="¿Cuándo no aplica?">
            <p>
              Los pedidos personalizados (por ejemplo, las fotos Polaroid
              impresas con tus imágenes) se hacen especialmente para vos, por
              eso la ley los excluye del derecho de arrepentimiento (art. 1116
              del Código Civil y Comercial). Si llegan con una falla, igual los
              rehacemos: mirá{" "}
              <Link href="/cambios-y-devoluciones" className="underline underline-offset-2">
                cambios y devoluciones
              </Link>
              .
            </p>
          </LegalSection>
          <p className="text-xs leading-6 text-[#2E2E2E]/60">
            Ley 24.240 de Defensa del Consumidor (art. 34), Código Civil y
            Comercial de la Nación (arts. 1110 a 1116) y Resolución 424/2020 de
            la Secretaría de Comercio Interior.
          </p>
        </LegalCard>
      </div>
    </LegalPage>
  );
}
