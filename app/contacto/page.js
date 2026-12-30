import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";
import PageHeading from "@/components/PageHeading";
import Map from "@/components/Map";
import { site, whatsapp } from "@/lib/site";
export const metadata = {
  title: "Contacto",
  description:
    "Contacta Locales Palmitas y agenda una visita a nuestros locales en Av. Universidad #1812, Coatzacoalcos.",
  alternates: { canonical: "/contacto/" },
};
export default function Contacto() {
  const info = [
    { Icon: MapPin, label: "Dirección", value: site.address },
    {
      Icon: Phone,
      label: "Teléfono",
      value: site.phone,
      href: "tel:" + site.tel,
    },
    {
      Icon: Mail,
      label: "Correo",
      value: site.email,
      href: "mailto:" + site.email,
    },
    { Icon: Clock, label: "Horario", value: site.hours },
  ];
  return (
    <>
      <PageHeading
        title="Estamos aquí para ayudarte"
        description="¿Tienes preguntas sobre la renta de un local? Contáctanos o agenda una visita."
      />
      <section className="shell py-12 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.35fr]">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">
              Información de contacto
            </h2>
            <div className="mt-7 grid gap-6">
              {info.map(({ Icon, label, value, href }) => (
                <div className="flex items-start gap-4" key={label}>
                  <div className="rounded-md bg-sand p-3 text-palm">
                    <Icon size={22} />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-bold">{label}</h3>
                    {href ? (
                      <a
                        className="mt-1 block break-words text-muted hover:underline"
                        href={href}
                      >
                        {value}
                      </a>
                    ) : (
                      <p className="mt-1 text-muted">{value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
            <a
              href={whatsapp()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary mt-8"
            >
              <MessageCircle size={18} /> Escríbenos por WhatsApp
            </a>
          </div>
          {/* <form
            action={site.formAction}
            method="POST"
            className="rounded-xl border border-stone-200 bg-sand p-6 sm:p-8"
          >
            <h2 className="text-2xl font-bold tracking-tight">
              Envíanos un mensaje
            </h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <label htmlFor="name" className="text-sm font-semibold">
                Nombre
                <input
                  id="name"
                  name="name"
                  autoComplete="name"
                  type="text"
                  required
                  className="field"
                  placeholder="Tu nombre"
                />
              </label>
              <label htmlFor="phone" className="text-sm font-semibold">
                Teléfono
                <input
                  id="phone"
                  name="phone"
                  autoComplete="tel"
                  type="tel"
                  required
                  className="field"
                  placeholder="Tu número"
                />
              </label>
              <label
                htmlFor="message"
                className="text-sm font-semibold sm:col-span-2"
              >
                Mensaje
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  required
                  className="field resize-y"
                  placeholder="Cuéntanos qué espacio estás buscando"
                />
              </label>
            </div>
            <button
              type="submit"
              className="btn btn-primary mt-6 w-full sm:w-auto"
            >
              Enviar mensaje
            </button>
          </form> */}
        </div>
        <div className="mt-12">
          <Map />
        </div>
      </section>
    </>
  );
}
