import { Photo } from '@/components/Img';
import EnquiryForm from '@/components/EnquiryForm';
import Faq from '@/components/Faq';
import { CONTACT } from '@/data';
import { IconFacebook, IconInstagram, IconYoutube, IconWhatsapp } from '@/components/Icons';

export const metadata = {
  title: 'Contact & Questions',
  description: 'Enquire about a Yin Yoga Therapy® teacher training by email or WhatsApp, and read the answers to the questions we are asked most.',
};

export default function Contact() {
  return (
    <>
      <section className="sec" data-bg="blush" aria-labelledby="enquire">
        <div className="wrap contact">
          <div className="contact-form">
            <h1 id="enquire" data-reveal>Enquire about a training</h1>
            <p className="lead" data-reveal>You can leave your inquiry using the contact form below. Your message opens ready to send in your email app or on WhatsApp.</p>
            <div data-reveal><EnquiryForm /></div>
          </div>
          <aside className="contact-panel on-dark" aria-label="Contact details">
            <Photo name="sea-meditation" alt="A teacher meditating on the rocks by the sea" sizes="(min-width: 900px) 30vw, 90vw" className="contact-photo" />
            <div className="contact-details">
              <h2>{CONTACT.org}</h2>
              <dl>
                <div><dt>Email</dt><dd><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></dd></div>
                <div><dt>WhatsApp</dt><dd><a href={CONTACT.whatsappLink} target="_blank" rel="noopener noreferrer">{CONTACT.whatsapp}</a></dd></div>
              </dl>
              <div className="socials">
                <a href={CONTACT.whatsappLink} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><IconWhatsapp /></a>
                <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><IconInstagram /></a>
                <a href={CONTACT.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook"><IconFacebook /></a>
                <a href={CONTACT.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube"><IconYoutube /></a>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="sec fit-footer" data-bg="peach" aria-labelledby="qa">
        <div className="wrap faq-grid">
          <aside className="faq-panel">
            <h2 id="qa" data-reveal>Questions &amp; Answers</h2>
            <p data-reveal>We have made a list of the more frequently asked questions we get about our trainings. Do reach out if you have any more questions.</p>
            <Photo name="deck-practice" alt="A student practising Yin Yoga on a bamboo deck" sizes="(min-width: 900px) 28vw, 90vw" className="faq-photo" />
            <a className="btn btn-maroon" href={CONTACT.whatsappLink} target="_blank" rel="noopener noreferrer" data-reveal><IconWhatsapp /> Ask on WhatsApp</a>
          </aside>
          <div className="faq-main" data-reveal><Faq /></div>
        </div>
      </section>
    </>
  );
}
