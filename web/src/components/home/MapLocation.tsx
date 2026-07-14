import { MapPin, Clock, Car, Phone } from 'lucide-react';
import { Reveal } from '../../lib/motion';
import { SectionHeading } from '../../lib/ui';

export default function MapLocation() {
  return (
    <section id="visit" className="section bg-cream-100 scroll-mt-20">
      <div className="container-x">
        <div className="grid items-stretch gap-8 lg:grid-cols-2">
          <Reveal className="order-1">
            <div className="h-full overflow-hidden rounded-2xl border border-sand-300 shadow-md">
              <iframe
                title="Map to Kelly's Hotel, Cranbourne"
                src="https://maps.google.com/maps?q=38-56%20High%20Street%20Cranbourne%20VIC%203977&t=&z=15&ie=UTF8&iwloc=&output=embed"
                className="h-[320px] w-full lg:h-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>

          <Reveal className="order-2" delay={0.1}>
            <SectionHeading eyebrow="Find Us" title="Your local, on High Street" />
            <ul className="mt-6 space-y-5">
              <Row Icon={MapPin} title="Address">
                38–56 High Street, Cranbourne VIC 3977
              </Row>
              <Row Icon={Clock} title="Open 7 days">
                Mon–Sun · 10:00am till late — kitchen open for lunch &amp; dinner
              </Row>
              <Row Icon={Car} title="Parking & Drive-Thru">
                Free on-site parking. Drive-thru bottle shop &amp; food off Childers Street.
              </Row>
              <Row Icon={Phone} title="Phone">
                <a href="tel:0359961004" className="font-semibold text-green-700 underline underline-offset-2">(03) 5996 1004</a>
              </Row>
            </ul>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="https://maps.google.com/?q=38-56+High+Street+Cranbourne+VIC+3977"
                target="_blank" rel="noopener noreferrer"
                className="btn btn-primary btn-lg w-full sm:w-auto"
              >
                Get Directions
              </a>
              <a href="tel:0359961004" className="btn btn-outline btn-lg w-full sm:w-auto">
                <Phone size={18} aria-hidden /> Call the Pub
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Row({ Icon, title, children }: { Icon: typeof MapPin; title: string; children: React.ReactNode }) {
  return (
    <li className="flex gap-4">
      <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-green-100 text-green-700">
        <Icon size={18} aria-hidden />
      </span>
      <div>
        <p className="text-sm font-semibold uppercase tracking-wide text-stone-500">{title}</p>
        <p className="text-ink-800">{children}</p>
      </div>
    </li>
  );
}
