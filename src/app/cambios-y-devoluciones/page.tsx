import type { Metadata } from "next";
import Link from "next/link";
import LegalPage, { LegalCard, LegalSection } from "@/components/LegalPage";
import { LEGAL } from "@/data/config";

export const metadata: Metadata = {
  title: "Cambios y devoluciones | Tesoria",
  description: "Cómo hacer un cambio o una devolución en Tesoria.",
};

export default function CambiosPage() {
  return (
    <LegalPage
      kicker="Ayuda"
      title="Cambios y devoluciones"
      intro={<p>Queremos que cada vela llegue perfecta a tu casa.</p>}
    >
      <LegalCard>
        <LegalSection title="Si llegó roto o con una falla">
          <p>
            Escribinos por WhatsApp apenas lo notes, con una foto del producto
            y del paquete. Te lo cambiamos por uno igual o te
            devolvemos el dinero, lo que prefieras. Los costos de envío corren
            por nuestra cuenta.
          </p>
        </LegalSection>

        <LegalSection title="Si querés cambiarlo por otro">
          {LEGAL.exchangeDays > 0 ? (
            <p>
              Podés cambiar un producto por otro (aroma, color o tamaño) dentro
              de los {LEGAL.exchangeDays} días hábiles de recibido, siempre que esté
              sin usar y en su envoltorio. En este caso, el envío del cambio
              corre por tu cuenta.
            </p>
          ) : (
            <p>
              Escribinos por WhatsApp y lo coordinamos. El producto tiene que
              estar sin usar y en su envoltorio.
            </p>
          )}
        </LegalSection>

        <LegalSection title="Si te arrepentiste de la compra">
          <p>
            Tenés 10 días corridos desde que lo recibiste para cancelar la
            compra, sin explicar el motivo y sin costo, desde el{" "}
            <Link href="/arrepentimiento" className="underline underline-offset-2">
              botón de arrepentimiento
            </Link>
            .
          </p>
        </LegalSection>

        <LegalSection title="Pedidos personalizados">
          <p>
            Las fotos Polaroid e impresiones se hacen con tus imágenes, por eso
            no tienen cambio ni arrepentimiento. Si llegan con una falla de
            impresión, las rehacemos sin costo.
          </p>
        </LegalSection>

        <LegalSection title="Reintegros">
          <p>
            Devolvemos el dinero por el mismo medio de pago que usaste, apenas
            recibimos el producto.
          </p>
        </LegalSection>
      </LegalCard>
    </LegalPage>
  );
}
