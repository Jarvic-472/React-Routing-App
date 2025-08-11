import aboutImage from '../assets/images/about-image.jpg'

export default function About() {
  return (
    <div>
      <h1>About Us</h1>
      <img 
        src={aboutImage} 
        alt="About us" 
        style={{ maxWidth: '500px' }}
      />
      <p>We are a leading provider of innovative solutions, delivering quality
        products and services to customers worldwide for over a decade.</p>
    </div>
  )
}