import { useState } from 'react'
import './App.css'
import Tenisnike from './assets/1e.jpg'
import Tenisnike2 from './assets/2e.jpg'
import Tenisnike3 from './assets/3e.jpg'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay } from 'swiper/modules'
import Tenisnike4 from './assets/e1.jpg'
import Tenisnike5 from './assets/e2.jpg'
import Tenisnike6 from './assets/e3.jpg'
import Tenisnike7 from './assets/e4.jpg'
import Logo from './assets/lob.webp'
import 'swiper/css'



function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <main>
      <header>    <Swiper
      spaceBetween={0}
      slidesPerView={1}
      loop={true}
            modules={[Autoplay]}
            autoplay={{
              delay: 3000, 
              disableOnInteraction: false, 
            }}
      onSlideChange={() => console.log('slide change')}
      onSwiper={(swiper) => console.log(swiper)}
    >
      <SwiperSlide><img src={Tenisnike4} alt="" className="img-prod" /></SwiperSlide>
      <SwiperSlide><img src={Tenisnike5} alt="" className="img-prod" /></SwiperSlide>
      <SwiperSlide><img src={Tenisnike6} alt="" className="img-prod" /></SwiperSlide>
      <SwiperSlide><img src={Tenisnike7} alt="" className="img-prod" /></SwiperSlide>
    </Swiper>
</header>
      <section className="produtos">

        {/*Produto 1 */}
        <a href="#" className="link-card">
          <div className="card">
          <img src={Tenisnike}alt="" className="img-prod" />
            <h2>Esmalte bauny Ayla</h2>
            <p className="desc">O esmalte Bauny Ayla tem acabamento metálico com brilho intenso, secagem rápida e pincel que facilita a aplicação. Sua fórmula é 9Free e hipoalergênica, oferecendo cor sofisticada e duradoura em um frasco de 9 ml.
</p>
            <p className="preco">R$ 8,82</p>
          <div className="avaliacao"> <span>★ ★ ★ ★ ☆</span> (472)</div>
          <div className="off">- 15%</div>
          </div>      
        </a>              

        {/*Produto 2 */}
        <a href="#" className="link-card">
          <div className="card">
          <img src={Tenisnike2}alt="" className="img-prod" />
            <h2>Esmalte Bauny Laura</h2>
            <p className="desc"> O esmalte Bauny Laura tem acabamento metalizado com efeito gel, secagem rápida e fórmula 9Free hipoalergênica, em frasco de 9 ml.
</p>
            <p className="preco">R$ 14,99</p>
          <div className="avaliacao"> <span>★ ★ ☆ ☆ ☆</span> (172)</div>
          <div className="off">- 15%</div>
          </div>      
        </a>              

        {/*Produto 3 */}
        <a href="#" className="link-card">
          <div className="card">
          <img src={Tenisnike3}alt="" className="img-prod" />
            <h2>Bauny Cosméticos 9free Justin</h2>
            <p className="desc">O ChatGPT disse:

O esmalte Bauny Justin é cremoso, de 9 ml, com fórmula 9Free hipoalergênica. Tem acabamento com efeito gel, secagem rápida, pincel de fácil aplicação e longa duração.</p>
            <p className="preco">R$ 16,73</p>
          <div className="avaliacao"> <span>★ ★ ★ ★ ★</span> (28)</div>
          <div className="off">- 15%</div>
          </div>      
        </a>                      
      </section>
       <section className="destaque">
          <iframe 
            width="100%" 
            height="315"
            src="https://www.youtube.com/embed/ocF-_PUPMrw?si=MQudWjXBbpgwtk2U&autoplay=1&mute=1&loop=1&playlist=ocF-_PUPMrw" 
            title="YouTube video player"
            frameborder="0"
            allow="autoplay; encrypted-media"
            allowfullscreen>
          </iframe>

        </section>

        <footer>

         <img src={Logo} alt="" className="logo-footer" /> 

          <div className="social-icons">
            <div className="icon">
              <img src="" alt="" id="instagram" />
            </div>
            <div className="icon">
              <img src="" alt="" id="discord" />
            </div>
            <div className="icon">
              <img src="" alt="" id="x" />
            </div>
            <div className="icon">
              <img src="" alt="" id="youtube" />
            </div>
          </div>

        </footer>
      </main>
    </>
  )
}

export default App