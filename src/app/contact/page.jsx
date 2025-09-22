import { LampEffect } from './lampeffect';
import { contactData } from '../../data/contact';
import ContactMarquee from './contactmarquee';  

export default function Contact() {
  return (
   <div className="min-h-screen">
      <LampEffect
        title={contactData.title}
        subtitle={contactData.subtitle}
      />
    <ContactMarquee className='bg-blue-400'/>
    </div>
  );
}