import { LampEffect } from '../../components/sections/home/lampeffect';
import { contactData } from '../../data/contact';

export default function Contact() {
  return (
    <LampEffect
      title={contactData.title}
      subtitle={contactData.subtitle}
    />
  );
}