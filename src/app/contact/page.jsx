import { LampEffect } from '../../components/sections/home/lampeffect';
import { contactData } from '../../data/contact';
import ContactMarquee from './contactmarquee';  
import ContactDetailsSection from './contactDetailsSection';

export default function Contact() {
  return (
   <div className="min-h-screen">
      <LampEffect
        title={contactData.title}
        subtitle={contactData.subtitle}
      />
    <ContactMarquee className='bg-blue-400'/>
    <ContactDetailsSection />
    </div>
  );
}