"use client";

import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { CONTACT_EMAIL } from "@/lib/constants";
import LegalDoc, { type LegalDocData } from "./LegalDoc";

const UPDATED = { en: "Last updated: December 27, 2026", es: "Última actualización: 27 de diciembre de 2026" };

const CONTENT: Record<"en" | "es", LegalDocData> = {
  en: {
    eyebrow: "Legal",
    title: "Privacy Policy",
    updated: UPDATED.en,
    intro:
      "This Privacy Policy explains what information Elaris Media (\u201cwe,\u201d \u201cus\u201d) collects through elarismedia.net, how we use it, and the choices you have. By using this site, you agree to the practices described here.",
    sections: [
      {
        heading: "Information we collect",
        body: [
          "Information you provide directly. When you submit our contact form, we collect your business name, your name, email address, phone number (optional), the services you're interested in, and any notes you share.",
          "Information collected automatically. Like most websites, our hosting provider may log basic technical data such as IP address, browser type, device type, and pages visited, for security and performance purposes.",
          "Local storage. We use your browser's local storage — not a tracking cookie — to remember your language preference (English/Spanish) between visits. It is never used to identify or track you across other sites.",
        ],
      },
      {
        heading: "How we use your information",
        body: [
          "To respond to your inquiry and put together a quote or proposal for our services.",
          "To deliver the marketing, web development, or advertising services you've engaged us for.",
          "To improve our website and communicate with you about your project.",
          "We do not sell your personal information.",
        ],
      },
      {
        heading: "How we share information",
        body: [
          "Service providers. We use Supabase to securely store contact-form submissions, and WhatsApp (Meta) if you choose to message us directly. These providers process data on our behalf under their own privacy practices.",
          "Legal requirements. We may disclose information if required by law or to protect our rights.",
        ],
      },
      {
        heading: "Cookies & tracking",
        body: [
          "elarismedia.net does not currently use advertising or analytics cookies. If that changes — for example, if we add Google Analytics or a Meta/Google ads pixel — we will update this policy and, where required, ask for your consent first.",
        ],
      },
      {
        heading: "Data retention",
        body: [
          "We keep contact-form submissions for as long as needed to respond to your inquiry or deliver services, and for reasonable business record-keeping afterward. You can ask us to delete your information at any time.",
        ],
      },
      {
        heading: "Your rights",
        body: [
          `Depending on where you live, you may have rights to access, correct, or delete your personal information, or to object to certain uses. To exercise these rights, email us at ${CONTACT_EMAIL}.`,
        ],
      },
      {
        heading: "Children's privacy",
        body: [
          "Our services are intended for business owners and are not directed at children under 13. We do not knowingly collect information from children.",
        ],
      },
      {
        heading: "Changes to this policy",
        body: ["We may update this Privacy Policy from time to time. The \u201clast updated\u201d date above reflects the most recent changes."],
      },
      {
        heading: "Contact us",
        body: [`Questions about this policy? Email us at ${CONTACT_EMAIL} or message us on WhatsApp.`],
      },
      {
        heading: "A note on legal compliance",
        body: [
          "This policy is a general description of our data practices and is not a substitute for legal advice. If your use of this site or our services requires compliance with specific regulations (such as GDPR or CCPA), please consult a licensed attorney.",
        ],
      },
    ],
  },
  es: {
    eyebrow: "Legal",
    title: "Política de Privacidad",
    updated: UPDATED.es,
    intro:
      "Esta Política de Privacidad explica qué información recopila Elaris Media (\u201cnosotros\u201d) a través de elarismedia.net, cómo la usamos y las opciones que tienes. Al usar este sitio, aceptas las prácticas descritas aquí.",
    sections: [
      {
        heading: "Información que recopilamos",
        body: [
          "Información que nos das directamente. Cuando envías nuestro formulario de contacto, recopilamos el nombre de tu negocio, tu nombre, correo electrónico, teléfono (opcional), los servicios que te interesan y cualquier nota adicional.",
          "Información recopilada automáticamente. Como la mayoría de los sitios web, nuestro proveedor de hosting puede registrar datos técnicos básicos como dirección IP, tipo de navegador, tipo de dispositivo y páginas visitadas, con fines de seguridad y rendimiento.",
          "Almacenamiento local. Usamos el almacenamiento local de tu navegador — no una cookie de rastreo — para recordar tu preferencia de idioma (inglés/español) entre visitas. Nunca se usa para identificarte o rastrearte en otros sitios.",
        ],
      },
      {
        heading: "Cómo usamos tu información",
        body: [
          "Para responder tu consulta y preparar una cotización o propuesta de nuestros servicios.",
          "Para brindarte los servicios de marketing, desarrollo web o publicidad que contrataste con nosotros.",
          "Para mejorar nuestro sitio web y comunicarnos contigo sobre tu proyecto.",
          "No vendemos tu información personal.",
        ],
      },
      {
        heading: "Cómo compartimos información",
        body: [
          "Proveedores de servicio. Usamos Supabase para almacenar de forma segura los envíos del formulario de contacto, y WhatsApp (Meta) si decides escribirnos directamente. Estos proveedores procesan datos en nuestro nombre bajo sus propias políticas de privacidad.",
          "Requisitos legales. Podemos divulgar información si la ley lo exige o para proteger nuestros derechos.",
        ],
      },
      {
        heading: "Cookies y rastreo",
        body: [
          "elarismedia.net actualmente no usa cookies de publicidad o analítica. Si eso cambia — por ejemplo, si agregamos Google Analytics o un píxel de anuncios de Meta/Google — actualizaremos esta política y, cuando sea necesario, pediremos tu consentimiento primero.",
        ],
      },
      {
        heading: "Retención de datos",
        body: [
          "Guardamos los envíos del formulario de contacto el tiempo necesario para responder tu consulta o brindarte servicios, y después por un período razonable de registro empresarial. Puedes pedirnos que eliminemos tu información en cualquier momento.",
        ],
      },
      {
        heading: "Tus derechos",
        body: [
          `Dependiendo de dónde vivas, puedes tener derecho a acceder, corregir o eliminar tu información personal, u oponerte a ciertos usos. Para ejercer estos derechos, escríbenos a ${CONTACT_EMAIL}.`,
        ],
      },
      {
        heading: "Privacidad de menores",
        body: [
          "Nuestros servicios están dirigidos a dueños de negocios y no están dirigidos a menores de 13 años. No recopilamos información de menores a sabiendas.",
        ],
      },
      {
        heading: "Cambios a esta política",
        body: ["Podemos actualizar esta Política de Privacidad de vez en cuando. La fecha de \u201cúltima actualización\u201d arriba refleja los cambios más recientes."],
      },
      {
        heading: "Contáctanos",
        body: [`¿Preguntas sobre esta política? Escríbenos a ${CONTACT_EMAIL} o por WhatsApp.`],
      },
      {
        heading: "Nota sobre cumplimiento legal",
        body: [
          "Esta política es una descripción general de nuestras prácticas de datos y no sustituye el asesoramiento legal. Si el uso de este sitio o de nuestros servicios requiere cumplir con regulaciones específicas (como GDPR o CCPA), consulta a un abogado con licencia.",
        ],
      },
    ],
  },
};

export default function PrivacyContent() {
  const { lang } = useLanguage();
  return <LegalDoc data={CONTENT[lang]} />;
}
