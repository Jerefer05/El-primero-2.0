import { randomBytes } from "node:crypto";
import { STORE } from "@/data/config";
import { isValidEmail, isValidPhone, toWhatsappNumber } from "@/lib/order";
import { allowRequest, type Limit } from "@/lib/rateLimit";

// Botón de arrepentimiento (Ley 24.240 art. 34 y Res. 424/2020).
// No pide registrarse: el comprador deja sus datos, recibe en el momento su
// código de trámite y a Lusi le llega el aviso por Telegram.

// Hasta 3 solicitudes por hora por conexión (definido acá para no chocar con
// otros cambios en rateLimit.ts).
const REFUND_LIMIT: Limit = { name: "arrepentimiento", max: 3, windowSeconds: 3600 };

function text(value: unknown, max = 200) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function bad(message: string, status = 400) {
  return Response.json({ error: message }, { status });
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

// Código de trámite: ARR-AAMMDD-XXXXXX (letras y números que no se confunden).
function refundCode() {
  const date = new Date().toISOString().slice(2, 10).replace(/-/g, "");
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const random = Array.from(randomBytes(6), (b) => alphabet[b % alphabet.length]).join("");
  return `ARR-${date}-${random}`;
}

export async function POST(request: Request) {
  if (!(await allowRequest(request, REFUND_LIMIT))) {
    return bad(
      "Hiciste varias solicitudes seguidas. Esperá un rato o escribinos por WhatsApp.",
      429,
    );
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return bad("Solicitud inválida.");
  }

  // Campo trampa: las personas no lo ven, los bots lo completan.
  if (text(body.website)) return Response.json({ code: refundCode(), notified: true });

  const name = text(body.name, 100);
  const email = text(body.email, 120);
  const phone = text(body.phone, 30);
  const orderNumber = text(body.orderNumber, 40);
  const purchaseDate = text(body.purchaseDate, 20);
  const reason = text(body.reason, 500);

  if (name.length < 2) return bad("Escribí tu nombre.");
  if (!isValidEmail(email)) return bad("Revisá el mail.");
  if (!isValidPhone(phone)) return bad("Revisá el WhatsApp.");

  const code = refundCode();
  const notified = await notifyOwner({
    code,
    name,
    email,
    phone,
    orderNumber,
    purchaseDate,
    reason,
  });

  return Response.json({ code, notified });
}

type Refund = {
  code: string;
  name: string;
  email: string;
  phone: string;
  orderNumber: string;
  purchaseDate: string;
  reason: string;
};

async function notifyOwner(refund: Refund) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) {
    console.error(`Arrepentimiento ${refund.code} sin aviso: falta Telegram.`);
    return false;
  }

  const e = escapeHtml;
  const message = [
    `↩️ <b>Botón de arrepentimiento</b>`,
    `Código: <b>${refund.code}</b>`,
    "",
    `👤 ${e(refund.name)}`,
    `📞 ${e(refund.phone)}`,
    `✉️ ${e(refund.email)}`,
    `🧾 Pedido: ${refund.orderNumber ? e(refund.orderNumber) : "no lo indicó"}`,
    refund.purchaseDate ? `📅 Compra: ${e(refund.purchaseDate)}` : null,
    refund.reason ? `📝 ${e(refund.reason)}` : null,
    "",
    "El comprador ya vio su código en la web. Coordinar la devolución (el envío de vuelta lo paga la tienda) y el reintegro del dinero.",
  ]
    .filter((line) => line !== null)
    .join("\n");

  const firstName = refund.name.split(" ")[0];
  const replyText = `¡Hola ${firstName}! Te escribimos de ${STORE.name}. Recibimos tu solicitud de arrepentimiento (código ${refund.code}). Coordinemos la devolución.`;

  const payload = JSON.stringify({
    chat_id: chatId,
    text: message,
    parse_mode: "HTML",
    reply_markup: {
      inline_keyboard: [
        [
          {
            text: "💬 Escribirle al cliente",
            url: `https://wa.me/${toWhatsappNumber(refund.phone)}?text=${encodeURIComponent(replyText)}`,
          },
        ],
      ],
    },
  });

  // Dos intentos rápidos: el comprador está esperando la respuesta.
  for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      const response = await fetch(
        `https://api.telegram.org/bot${token}/sendMessage`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: payload,
          signal: AbortSignal.timeout(8000),
        },
      );
      if (response.ok) return true;
      console.error(
        `Telegram rechazó el arrepentimiento ${refund.code}:`,
        response.status,
      );
    } catch (error) {
      console.error(`No se pudo avisar el arrepentimiento ${refund.code}:`, error);
    }
    if (attempt === 1) await new Promise((resolve) => setTimeout(resolve, 1500));
  }
  return false;
}
