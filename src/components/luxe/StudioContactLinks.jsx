import { Mail, MessageCircle } from 'lucide-react';

const whatsAppUrl = 'https://wa.me/971509560110?text=Hello%20LuxeSpaces%2C%20I%20would%20like%20to%20enquire%20about%20a%20private%20project.';

export function FloatingWhatsApp() {
  return (
    <a className="floating-whatsapp" href={whatsAppUrl} target="_blank" rel="noopener noreferrer" aria-label="Message LuxeSpaces on WhatsApp" title="Message the studio on WhatsApp">
      <svg viewBox="0 0 28 28" width="27" height="27" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M24 13.5a10 10 0 0 1-14.8 8.8L4 24l1.6-5.3A10 10 0 1 1 24 13.5Z" />
        <path d="m10.2 8.4 1.5 3-1.1 1.4c.9 1.8 2.3 3.2 4.3 4l1.3-1.4 3 1.4c.1 1.7-1.2 2.9-2.9 2.5-4.5-1.1-8-4.8-8.8-8.4-.3-1.5.9-2.8 2.7-2.5Z" />
      </svg>
    </a>
  );
}

export default function StudioContactLinks() {
  return (
    <div className="studio-contact-links">
      <a href="mailto:contact@luxespaces.ae?subject=Private%20project%20enquiry">
        <Mail aria-hidden="true" /><span>Email the studio<small>contact@luxespaces.ae</small></span>
      </a>
      <a href={whatsAppUrl} target="_blank" rel="noopener noreferrer">
        <MessageCircle aria-hidden="true" /><span>WhatsApp<small>+971 50 9560110</small></span>
      </a>
    </div>
  );
}
