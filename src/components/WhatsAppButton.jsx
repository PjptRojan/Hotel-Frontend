import { MessageCircle } from 'lucide-react';

/**
 * WhatsAppButton Component
 * Floating WhatsApp chat button (fixed bottom-right)
 */
const WhatsAppButton = () => {
  const whatsappNumber = '9779812345678'; // Nepal WhatsApp number
  const message = encodeURIComponent(
    'Hello! I would like to make a reservation at Farmhouse Resort.'
  );
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${message}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-4 py-3 bg-green-500 text-white rounded-full shadow-lg hover:bg-green-600 hover:shadow-xl hover:scale-105 transition-all duration-300 group"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle size={22} className="fill-current" />
      <span className="hidden sm:inline text-sm font-semibold">Chat with us</span>
    </a>
  );
};

export default WhatsAppButton;
