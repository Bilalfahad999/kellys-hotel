import { Link } from 'react-router-dom';
import Seo, { RESTAURANT_LD } from '../components/Seo';
import PageHero from '../components/PageHero';
import CTABand from '../components/CTABand';
import Community from '../components/home/Community';
import { Reveal } from '../lib/motion';
import { SectionHeading } from '../lib/ui';
import { PAGE_IMG } from '../data/pages';
import { Trophy, HandHeart, Megaphone } from 'lucide-react';

const INITIATIVES = [
  { Icon: Trophy, title: 'Club sponsorship', text: 'Proud backers of local footy, cricket and netball sides across Casey.' },
  { Icon: HandHeart, title: 'Fundraisers & raffles', text: 'Weekly meat raffles and event nights that give back to local causes.' },
  { Icon: Megaphone, title: 'A gathering place', text: 'From wakes to premiership celebrations, we host the moments that matter.' },
];

export default function CommunityPage() {
  return (
    <>
      <Seo
        title="Community — Kelly's Hotel Cranbourne"
        description="Kelly's Hotel is proud to support Cranbourne: club sponsorships, fundraisers and a gathering place for the community since 1917. Get involved."
        path="/community"
        image={PAGE_IMG.community}
        jsonLd={RESTAURANT_LD}
      />
      <PageHero
        eyebrow="Our Community"
        title="More than a pub — a part of the town"
        intro="We pour the after-match beers, host the fundraisers and back the local sides. When Cranbourne celebrates, Kelly's is where it happens."
        image={PAGE_IMG.community}
        crumbs={[{ label: 'Community' }]}
      />

      <section className="section container-x">
        <Reveal><SectionHeading eyebrow="How we help" title="Backing our own" align="center" /></Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {INITIATIVES.map(({ Icon, title, text }) => (
            <Reveal key={title}>
              <div className="h-full rounded-xl border border-sand-300 bg-white p-8 shadow-sm">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-green-100 text-green-700"><Icon size={22} aria-hidden /></span>
                <h3 className="mt-4 font-display text-xl font-semibold text-ink-900">{title}</h3>
                <p className="mt-2 text-ink-700">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Reuse the stats + partners band */}
      <Community />

      <section className="section container-x">
        <Reveal className="mx-auto max-w-2xl rounded-2xl bg-cream-100 p-8 text-center md:p-12">
          <SectionHeading align="center" eyebrow="Get involved" title="Looking for support?" />
          <p className="mt-3 text-ink-700">
            Running a local club or fundraiser? We'd love to hear from you. Drop us a line and let's
            find a way to help.
          </p>
          <Link to="/contact" className="btn btn-primary btn-lg mt-6">Get in Touch</Link>
        </Reveal>
      </section>

      <CTABand title="Come celebrate with us" />
    </>
  );
}
