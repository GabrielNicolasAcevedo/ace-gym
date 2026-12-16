import HeroSlider from "./HeroSlider"


const Hero = () => {
  return (
    <section 
    id="home"
    className='
    relative
    bg-hero bg-cover bg-center bg-no-repeat 
    h-[80vh] lg:h-[912px]
    '>
        <div className='site-container h-full'>
          
          {/** Hero Slider */}
          <HeroSlider />

        </div>
    </section>
  )
}

export default Hero