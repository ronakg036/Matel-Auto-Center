import { Contact as ContactSection } from '../components/Contact';
import { Seo } from '../components';

const ContactPage = () => {
  return (
    <>
      <Seo
        title='Contact Matel Auto Center | Shapar, Gujarat'
        description='Contact Matel Auto Center for genuine 2-wheeler auto parts, stock checks, and shop visits in Shapar, Gujarat.'
        keywords='contact matel auto center, auto parts shop contact, Shapar Gujarat'
      />
      <ContactSection />
    </>
  );
};

export default ContactPage;