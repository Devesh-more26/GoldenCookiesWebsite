import { useState, useEffect, useRef } from 'react'
import './App.css'
import cookie from './assets/images/Large_Cookie_img.avif';
import Card from './components/Card.jsx'
import Dropdown from './components/Dropdown.jsx'
import card1 from './assets/images/card1-img.avif'
import card2_img from './assets/images/card2_img.avif'
import card3_img from './assets/images/card3_img.avif'
import Footer from './components/Footer.jsx'

function App() {

  const [scrollY, setScrollY] = useState(0);
  let ref = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
      const scrollValue = window.scrollY
      if (scrollValue >= 350) {
        ref.current.style.opacity = '0';
      } else {
        ref.current.style.opacity = '1';
      }
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div className='m-0 p-0 box-border'>
      {/* header section */}
      <div
        id='topSection'
        className='sticky top-0 transition duration-300 ease-in-out w-100%'
        ref={ref}
      >
        <div className='bg-pink-200 h-[40px] w-100% flex justify-center items-center text-blue-700'>
          <p>FREE DELIVIERY OVER $40</p>
        </div>

        <div className='flex h-[50px] items-center bg-yellow-50 justify-between pl-[10px] pr-[10px]'>
          <ul className='flex justify-evenly text-blue-700 md:w-[350px]'>
            <div className='md:hidden'>
              <Dropdown></Dropdown>
            </div>
            <div className='hidden md:flex md:justify-evenly md:w-[350px]'>
              <li>Shop Boxes</li>
              <li>Gift Card</li>
              <li>Contact</li>
            </div>

          </ul>

          <div className='text-xl text-blue-700 font-bold md:ml-[170px] '>
            GoldenCookies
          </div>

          <div className='text-blue-700 flex items-center w-[80px] md:ml-[430px] md:mr-[50px]'>
            Log In
            <span class="material-symbols-outlined">
              favorite
            </span>
          </div>
        </div>
      </div>

      {/* hero section */}
      <div className="absolute top-0 -z-10">
        <img className="brightness-70 mt-[90px] h-[400px] md:mt-[53px] md:h-full" src={cookie} alt="" />
      </div>


      <div className='h-[260px] flex justfiy-center mt-[75px] items-center flex-col md:mt-[75px] md:h-[460px] md:items-center md:justify-center'>
        <h1 className='text-white font-bold text-[15px] text-center pl-[10px] md:pl-[0px] md:text-[17px] md:text-center'>GOLDEN COOKIES</h1>
        <h1 className='text-white font-bold text-[30px] text-center pl-[10px] md:text-[54.3411px]'>HANDMADE HEVENLY</h1>
        <h1 className='text-white font-bold text-[30px] text-center pl-[10px] md:text-[54.3411px]/[0.5]'>COOKIE BOXES</h1>
        <div className='flex justify-between w-[350px] font-bold items-center md:w-[600px]'>
          <div>
            <h1 className='text-white text-[15px] w-[50%] pl-3 md:mt-9 md:text-[16px]'>SAN FRANCISCO</h1>
          </div>
          <div>
            <h1 className='text-white text-[15px] w-[50%] md:mt-9 md:text-[16px]'>SINCE 2035</h1>
          </div>
        </div>

        <div className='border-r-2 border-b-2 cursor-pointer mt-[15px] text-[20px] bg-pink-200 w-[190px] h-[55px] rounded-[36px] text-xl flex items-center justify-center text-blue-700 hover:bg-blue-700 hover:text-pink-200 hover:border-pink-200 md:w-[230px] md:h-[60px]'>SHOP YOUR BOX</div>
      </div>

      {/* card header section */}
      <div className='-z-1'>
        <div className='flex justify-between mt-[80px] mb-[40px] p-6 items-center'>
          <h1 className='text-4xl font-bold text-blue-700 '>Our Top Sellers</h1>
          <div className='border-r-2 border-b-2 cursor-pointer bg-blue-700 w-[260px] h-[55px] rounded-[36px] text-xl flex items-center justify-center text-pink-200 hover:bg-pink-200 hover:border-blue-700 hover:text-blue-700 md:w-[220px] md:h-[60px]'>SHOP NOW</div>
        </div>
      </div>

      {/* card section */}
      <div className='md:flex'>
        <Card my_img={card1} my_title={"The Dream Combo"}></Card>
        <Card my_img={card2_img} my_title={"Upside Downs"}></Card>
        <Card my_img={card3_img} my_title={"The Classics"}></Card>
      </div>

      {/* footer section */}
      <div>
        <Footer></Footer>
      </div>

    </div>
  )
}

export default App
