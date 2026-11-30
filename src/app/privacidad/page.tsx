import type { Metadata } from "next";
import LegalPage, { LegalCard, LegalSection } from "@/components/LegalPage";
import { LEGAL, STORE } from "@/data/config";

export const metadata: Metadata = {
  title: "Política de privacidad | Tesoria",
  description: "Qué datos guarda Tesoria, para qué y cómo pedir que los borremos.",
};

export default function PrivacidadPage() {
  const owner = LEGAL.businessName || STORE.name;
  return (
    <LegalPage kicker="Tus datos" title="Política de privacidad">
      <LegalCard>
        <LegalSection title="Quién guarda tus datos">
          <p>
            Los datos que dejás en esta web los guarda {owner}
            {LEGAL.cuit ? ` (CUIT ${LEGAL.cuit})` : ""}
            {LEGAL.address ? `, con domicilio en ${LEGAL.address}` : ""}.
          </p>
        </LegalSection>

        <LegalSection title="Qué datos pedimos y para qué">
          <ul className="list-disc space-y-2 pl-5">
            <li>
              <strong>Al comprar:</strong> nombre, mail, WhatsApp y dirección
              de envío. Los usamos solo para preparar, cobrar y enviar tu
              pedido, y para escribirte sobre él.
            </li>
            <li>
              <strong>En pedidos de fotos:</strong> las imágenes que subís. Las
              usamos solo para imprimir tu pedido y no las compartimos.
            </li>
            <li>
              <strong>Al usar el botón de arrepentimiento:</strong> tus datos
              de contacto, para coordinar la devolución.
            </li>
          </ul>
          <p>
            No vendemos ni compartimos tus datos con otras empresas para
            publicidad. Se guardan en servicios de alojamiento seguros (Vercel
            y Supabase) que trabajan para nosotros.
          </p>
        </LegalSection>

        <LegalSection title="Estadísticas">
          <p>
            Podemos usar herramientas como Google Analytics o el Píxel de Meta
            para saber cuántas personas visitan la web y qué productos miran.
            Estas herramientas usan cookies y no nos muestran quién sos.
          </p>
        </LegalSection>

        <LegalSection title="Tus derechos">
          <p>
            Podés pedirnos ver, corregir o borrar tus datos cuando quieras,
            escribiéndonos por WhatsApp
            {LEGAL.email ? ` o a ${LEGAL.email}` : ""}. Te respondemos dentro
            de los 10 días hábiles.
          </p>
          <p className="text-xs leading-6 text-[#2E2E2E]/65">
            El titular de los datos personales tiene la facultad de ejercer el
            derecho de acceso a los mismos en forma gratuita a intervalos no
            inferiores a seis meses, salvo que se acredite un interés legítimo
            al efecto conforme lo establecido en el artículo 14, inciso 3 de la
            Ley Nº 25.326. La Agencia de Acceso a la Información Pública, en su
            carácter de Órgano de Control de la Ley Nº 25.326, tiene la
            atribución de atender las denuncias y reclamos que interpongan
            quienes resulten afectados en sus derechos por incumplimiento de
            las normas vigentes en materia de protección de datos personales.
          </p>
        </LegalSection>
      </LegalCard>
    </LegalPage>
  );
}
