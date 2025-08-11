import contactImage from '../assets/images/contact-image.jpg'

export default function Contact() {
  return (
    <div>
      <h1>Contact Us</h1>
      <img 
        src={contactImage} 
        alt="Contact us" 
        style={{ maxWidth: '500px' }}
      />
      <p>Get in touch with our team for any inquiries, support, or collaboration
        opportunities.</p>
    </div>
  )
}