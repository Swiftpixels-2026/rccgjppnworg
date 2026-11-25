import { Mail, MapPin, Phone } from "lucide-react";
import { createFileRoute } from "@tanstack/react-router";

import { ChurchPage } from "@/components/church-site";
import { churchPageHead } from "@/lib/church-page-head";

export const Route = createFileRoute("/contact")({
  head: () => churchPageHead({
    title: "Contact us",
    description: "Official contact information for RCCG Jesus People Parish will be shared once confirmed by the church.",
    path: "/contact",
  }),
  component: ContactPage,
});

const contactDetails = [
  { title: "Email", description: "To be confirmed", icon: Mail },
  { title: "Telephone", description: "To be confirmed", icon: Phone },
  { title: "Address", description: "North Wool, London · full address to be confirmed", icon: MapPin },
];

function ContactPage() {
  return (
    <ChurchPage
      eyebrow="GET IN TOUCH"
      title="We’d love to hear from you."
      intro="Official contact details will be published here once confirmed by the church."
    >
      <section className="interior-section" aria-labelledby="contact-details-title">
        <div className="interior-section__heading">
          <p className="eyebrow eyebrow--green">CONTACT INFORMATION</p>
          <h2 id="contact-details-title">Details to follow.</h2>
        </div>
        <div className="interior-grid interior-grid--three">
          {contactDetails.map(({ title, description, icon: Icon }) => (
            <article className="interior-detail" key={title}>
              <Icon aria-hidden="true" />
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
        <p className="interior-note">
          No contact form is active on this page. Email, phone, social media, and full address details will be added after they are confirmed.
        </p>
      </section>
    </ChurchPage>
  );
}