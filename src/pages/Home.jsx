import homeImage from '../assets/images/home-image.jpg'

export default function Home() {
  return (
    <div>
      <h1>Home Page</h1>
      <img 
        src={homeImage} 
        alt="Home illustration" 
        style={{ maxWidth: '500px' }}
      />
      <p>We provide top-quality products and services to our customers.</p>
    </div>
  )
}