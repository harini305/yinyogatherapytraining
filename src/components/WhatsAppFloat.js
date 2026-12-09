import { CONTACT } from '@/data';
import { IconWhatsapp } from './Icons';

export default function WhatsAppFloat() {
  return (
    <a className="wa-float" href={CONTACT.whatsappLink} target="_blank" rel="noopener noreferrer" aria-label="Chat with us on WhatsApp">
      <IconWhatsapp width={26} height={26} />
    </a>
  );
}
