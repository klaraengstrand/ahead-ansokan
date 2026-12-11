import { cvHref } from '../content/site';

export const contact = {
  email: 'klara.engstrand@gmail.com',
  phone: '+46 72 500 19 21',
  phoneHref: 'tel:+46725001921',
  site: 'https://www.engstrandagency.com',
  linkedin: null as string | null,
};

export function Contact() {
  return (
    <div className="contact">
      <blockquote className="contact__quote">
        <p>
          ”Vi söker dig som vill utforska möjligheterna med AI och ny teknik, omsätta idéer i praktiken och driva
          utvecklingen framåt tillsammans med våra byråer.”
        </p>
      </blockquote>
      <p className="contact__why" data-claim="C30">
        Så började inlägget på LinkedIn där jag hittade rollen. Jag kände mig träffad, för det är precis det jag vill
        arbeta med.
      </p>

      <ul className="contact__list">
        <li><span>E-post</span><a href={`mailto:${contact.email}`}>{contact.email}</a></li>
        <li><span>Telefon</span><a href={contact.phoneHref}>{contact.phone}</a></li>
        <li><span>CV</span><a href={cvHref} download>Ladda ner CV (PDF)</a></li>
        <li><span>Webb</span><a href={contact.site} rel="noopener noreferrer">engstrandagency.com</a></li>
        {contact.linkedin && (
          <li><span>LinkedIn</span><a href={contact.linkedin} rel="noopener noreferrer">Min profil</a></li>
        )}
      </ul>
    </div>
  );
}
