"use client";

import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { CONTACT_EMAIL } from "@/lib/constants";
import LegalDoc, { type LegalDocData } from "./LegalDoc";

const UPDATED = { en: "Last updated: December 27, 2026", es: "Última actualización: 27 de diciembre de 2026" };

const CONTENT: Record<"en" | "es", LegalDocData> = {
  en: {
    eyebrow: "Legal",
    title: "Terms of Service",
    updated: UPDATED.en,
    intro:
      "These Terms of Service (\u201cTerms\u201d) govern your use of elarismedia.net and any services you engage Elaris Media to provide. By using this site or engaging our services, you agree to these Terms.",
    sections: [
      {
        heading: "Our services",
        body: [
          "Elaris Media provides marketing, content, web development, and advertising services. The specific scope, deliverables, timeline, and pricing for any engagement are defined separately in your proposal or service agreement — not on this website.",
        ],
      },
      {
        heading: "No guaranteed results",
        body: [
          "Marketing performance depends on many factors outside our control, including platform algorithm changes, market conditions, and your own business operations. We do not guarantee specific results such as follower counts, rankings, leads, or revenue.",
        ],
      },
      {
        heading: "Client responsibilities",
        body: [
          "You're responsible for providing accurate information, timely feedback, and any assets (logos, copy, access credentials) we need to deliver services.",
        ],
      },
      {
        heading: "Payment",
        body: [
          "Payment terms — including deposits, billing schedule, and cancellation terms — are set out in your individual service agreement with Elaris Media, not on this website.",
        ],
      },
      {
        heading: "Intellectual property",
        body: [
          "Once a project is paid in full, you own the final deliverables created specifically for you. Elaris Media retains the right to showcase completed work in our portfolio and marketing materials unless you request otherwise in writing.",
        ],
      },
      {
        heading: "Third-party platforms",
        body: [
          "Our services may involve third-party platforms (such as Meta, Google, or hosting providers). We are not responsible for outages, policy changes, or account actions taken by these platforms.",
        ],
      },
      {
        heading: "Limitation of liability",
        body: [
          "To the fullest extent permitted by law, Elaris Media is not liable for indirect, incidental, or consequential damages arising from your use of our website or services.",
        ],
      },
      {
        heading: "Termination",
        body: [
          "Either party may end an engagement according to the terms in your service agreement. Provisions related to payment, intellectual property, and liability survive termination.",
        ],
      },
      {
        heading: "Governing law",
        body: ["These Terms are governed by the laws of the State of Florida, without regard to conflict-of-law principles."],
      },
      {
        heading: "Changes to these terms",
        body: ["We may update these Terms from time to time. Continued use of our site or services after changes means you accept the updated Terms."],
      },
      {
        heading: "Contact us",
        body: [`Questions? Email us at ${CONTACT_EMAIL}.`],
      },
      {
        heading: "Disclaimer",
        body: [
          "These Terms are a general template and not a substitute for legal advice tailored to your business. We recommend having them reviewed by a Florida-licensed attorney before relying on them, especially the liability and governing-law provisions.",
        ],
      },
    ],
  },
  es: {
    eyebrow: "Legal",
    title: "Términos de Servicio",
    updated: UPDATED.es,
    intro:
      "Estos Términos de Servicio (\u201cTérminos\u201d) rigen el uso de elarismedia.net y de cualquier servicio que contrates con Elaris Media. Al usar este sitio o contratar nuestros servicios, aceptas estos Términos.",
    sections: [
      {
        heading: "Nuestros servicios",
        body: [
          "Elaris Media ofrece servicios de marketing, contenido, desarrollo web y publicidad. El alcance específico, los entregables, el cronograma y el precio de cada proyecto se definen por separado en tu propuesta o contrato de servicio — no en este sitio web.",
        ],
      },
      {
        heading: "Sin resultados garantizados",
        body: [
          "El desempeño del marketing depende de muchos factores fuera de nuestro control, incluyendo cambios en los algoritmos de las plataformas, condiciones del mercado y la operación de tu propio negocio. No garantizamos resultados específicos como número de seguidores, posicionamiento, leads o ingresos.",
        ],
      },
      {
        heading: "Responsabilidades del cliente",
        body: [
          "Eres responsable de proporcionar información precisa, retroalimentación a tiempo y cualquier recurso (logos, textos, credenciales de acceso) que necesitemos para brindar los servicios.",
        ],
      },
      {
        heading: "Pagos",
        body: [
          "Los términos de pago — incluyendo depósitos, calendario de facturación y condiciones de cancelación — se establecen en tu contrato de servicio individual con Elaris Media, no en este sitio web.",
        ],
      },
      {
        heading: "Propiedad intelectual",
        body: [
          "Una vez pagado el proyecto en su totalidad, eres dueño de los entregables finales creados específicamente para ti. Elaris Media conserva el derecho de mostrar el trabajo terminado en su portafolio y materiales de marketing, a menos que solicites lo contrario por escrito.",
        ],
      },
      {
        heading: "Plataformas de terceros",
        body: [
          "Nuestros servicios pueden involucrar plataformas de terceros (como Meta, Google o proveedores de hosting). No somos responsables de caídas, cambios de política o acciones tomadas por estas plataformas sobre tu cuenta.",
        ],
      },
      {
        heading: "Limitación de responsabilidad",
        body: [
          "En la máxima medida permitida por la ley, Elaris Media no es responsable por daños indirectos, incidentales o consecuentes derivados del uso de nuestro sitio web o servicios.",
        ],
      },
      {
        heading: "Terminación",
        body: [
          "Cualquiera de las partes puede finalizar un contrato según los términos establecidos en tu acuerdo de servicio. Las disposiciones relacionadas con pagos, propiedad intelectual y responsabilidad siguen vigentes tras la terminación.",
        ],
      },
      {
        heading: "Ley aplicable",
        body: ["Estos Términos se rigen por las leyes del Estado de Florida, sin tener en cuenta sus principios de conflicto de leyes."],
      },
      {
        heading: "Cambios a estos términos",
        body: ["Podemos actualizar estos Términos de vez en cuando. Si sigues usando nuestro sitio o servicios después de un cambio, se considera que aceptas los Términos actualizados."],
      },
      {
        heading: "Contáctanos",
        body: [`¿Preguntas? Escríbenos a ${CONTACT_EMAIL}.`],
      },
      {
        heading: "Aviso",
        body: [
          "Estos Términos son una plantilla general y no sustituyen el asesoramiento legal adaptado a tu negocio. Recomendamos que un abogado con licencia en Florida los revise antes de confiar en ellos, especialmente las cláusulas de responsabilidad y ley aplicable.",
        ],
      },
    ],
  },
};

export default function TermsContent() {
  const { lang } = useLanguage();
  return <LegalDoc data={CONTENT[lang]} />;
}
