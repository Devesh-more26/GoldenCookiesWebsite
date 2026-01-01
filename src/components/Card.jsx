import '../App.css';
import card1 from '../assets/images/card1-img.avif'

function Card({my_img, my_title}){
    return(
        <div className='w-[340px] h-[420px] bg-pink-200 mb-[15px] mx-auto md:w-[384px] md:h-[500px] md:mr-[20px] md:mb-[0px]'>
            <div className='w-[340px] h-[340px] flex items-center justify-center relative md:w-[384px] md:h-[400px]'>
                <div className="bg-blue-700 w-[100px] text-center rounded-[36px] text-pink-200 absolute top-8 left-8">Best Seller</div>
                <img className='w-[300px] h-[300px] md:w-[354px] md:h-[354px]' src={my_img} />
            </div>

            <div>
                <h1 className='text-[20px] text-center font-bold text-blue-700'>{my_title}</h1>
                <hr className='border-blue-700 w-[80px] mx-auto' />
                <h3 className='text-center text-[18px] text-blue-700'>$32.00</h3>
            </div>
            
        </div>
    )
}

export default Card