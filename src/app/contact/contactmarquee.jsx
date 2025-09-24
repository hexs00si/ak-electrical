'use client';

import { contactMarqueeData } from '../../data/contactmarquee';
import { Mail, Instagram, Phone } from 'lucide-react';

const ContactMarquee = ({ 
  speed = 10, 
  pauseOnHover = true, 
  className = "" 
}) => {
  const { phone, email, instagram } = contactMarqueeData;

  // Handle email click
  const handleEmailClick = (e) => {
    e.preventDefault();
    window.location.href = `mailto:${email}`;
  };

  // Handle Instagram click
  const handleInstagramClick = (e) => {
    e.preventDefault();
    window.open(instagram.url, '_blank', 'noopener,noreferrer');
  };

  // Create marquee items array for seamless scrolling
  const marqueeItems = Array(6).fill(null).map((_, index) => (
    <div key={index} className="marquee-item flex items-center whitespace-nowrap">
      {/* Email */}
      <div className="flex items-center space-x-2 mx-6 hover:scale-105 transition-all duration-300">
        <Mail className="w-4 h-4 text-white" />
        <button
          onClick={handleEmailClick}
          className="font-sans font-medium text-white hover:text-accent-gold transition-all duration-300 cursor-pointer"
          aria-label={`Send email to ${email}`}
        >
          {email}
        </button>
      </div>

      {/* Separator */}
      <div className="text-white mx-4">|</div>

      {/* Phone */}
      <div className="flex items-center space-x-2 mx-6 hover:scale-105 transition-all duration-300">
        <Phone className="w-4 h-4 text-white" />
        <span className="font-sans font-medium text-white transition-all duration-300">
          {phone}
        </span>
      </div>

      {/* Separator */}
      <div className="text-white mx-4">|</div>

      {/* Instagram */}
      <div className="flex items-center space-x-2 mx-6 hover:scale-105 transition-all duration-300">
        <Instagram className="w-4 h-4 text-white" />
        <button
          onClick={handleInstagramClick}
          className="font-sans font-medium text-white hover:text-accent-gold transition-all duration-300 cursor-pointer"
          aria-label={`Visit our Instagram ${instagram.handle}`}
        >
          {instagram.handle}
        </button>
      </div>

      {/* Separator */}
      <div className="text-white mx-4">|</div>
    </div>
  ));

  const customStyle = speed !== 50 ? {
    '--marquee-duration': `${speed}s`
  } : {};

  return (
    <>
      <style jsx>{`
        .marquee-container {
          --marquee-duration: ${speed}s;
        }
        
        .marquee-content {
          display: flex;
          animation: marquee var(--marquee-duration) linear infinite;
        }
        
        .marquee-container:hover .marquee-content {
          animation-play-state: ${pauseOnHover ? 'paused' : 'running'};
        }
        
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        
        .marquee-item {
          flex-shrink: 0;
        }
      `}</style>

      <div 
        className={`marquee-container w-full overflow-hidden bg-primary-blue border-t border-b border-accent-gold/20 py-3 ${className}`}
        style={customStyle}
      >
        <div className="marquee-content">
          {marqueeItems}
        </div>
      </div>
    </>
  );
};

export default ContactMarquee;