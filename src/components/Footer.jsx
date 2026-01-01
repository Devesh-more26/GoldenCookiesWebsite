function Footer() {
    return (
        // footer container
        <div className="bg-pink-200 w-100% h-[1000px] mt-[50px] md:h-[105vh]">
            <div className="md:flex">
                <div className="flex flex-col items-center h-[480px] text-nowrap md:flex-row md:items-start md:w-[50%] md:h-[250px]">
                    <ul className="mb-[30px] mt-[30px] text-center text-blue-700 md:text-left md:mt-[70px] md:ml-[30px]">
                        <li className="hover:underline cursor-pointer">Home</li>
                        <li className="hover:underline cursor-pointer">Shop</li>
                        <li className="hover:underline cursor-pointer">Gift Card</li>
                        <li className="hover:underline cursor-pointer">Contact</li>
                    </ul>
                    <ul className="mb-[30px] text-center text-blue-700 md:text-left md:mt-[70px] md:ml-[110px]">
                        <li className="hover:underline cursor-pointer">Terms & Conditions</li>
                        <li className="hover:underline cursor-pointer">Privacy Policy</li>
                        <li className="hover:underline cursor-pointer">Refund Policy</li>
                        <li className="hover:underline cursor-pointer">Shipping Policy</li>
                        <li className="hover:underline cursor-pointer">Accessibility Statement</li>
                        <li className="hover:underline cursor-pointer">FAQ</li>
                    </ul>
                    <ul className="mb-[30px] text-center text-blue-700 md:text-left md:mt-[70px] md:ml-[90px]">
                        <li className="hover:underline cursor-pointer">500 Terry Francine Street</li>
                        <li className="hover:underline cursor-pointer">San Francisco, CA 94158</li>
                        <li className="hover:underline cursor-pointer">info@mysite.com</li>
                        <li className="hover:underline cursor-pointer">123-456-7890</li>
                    </ul>
                </div>

                <div className="ml-[20px] md:mt-[90px] ">
                    <h1 className="text-[20px] font-bold text-blue-700 md:text-[30px] md:ml-[30px]">Subscribe to the Golden Cookies</h1>
                    <h1 className="text-[20px] font-bold text-blue-700 md:text-[30px] md:ml-[30px]">newsletter for updates and special</h1>
                    <h1 className="text-[20px] font-bold text-blue-700 md:text-[30px] md:ml-[30px]">discount!</h1>
                    <div className="mt-[20px]">
                        <input
                            type="checkbox"
                            name="text"
                            className="w-[20px] h-[20px] md:ml-[30px]"
                        />
                        <label
                            htmlFor="text"
                            className="text-blue-700 ml-[10px]"
                        >Yes, subscribe me to your newsletter. *</label>
                    </div>

                    <div className="sm:flex mt-10">
                        <div>
                            <h1 className="mt-[20px] text-blue-700 md:ml-[30px]">Email. *</h1>
                            <input
                                type="text"
                                className="mt-[20px] focus:outline-none md:ml-[30px] w-[90%] md:w-[330px]"
                            />
                        <hr className="border-[0.5px] border-blue-700 md:ml-[30px] w-[330px] md:w-[400px]" />
                        </div>

                        <div className="w-[140px] text-[20px] h-[40px] cursor-pointer text-pink-200 bg-blue-700 flex justify-center items-center rounded-[36px] mt-[30px] hover:text-blue-700 hover:bg-pink-200 hover:border-blue-700 hover:border-[1px] ">
                            Submit
                        </div>
                    </div>


                </div>


            </div>
            <div className="h-[120px] ml-[20px] mt-[40px] md:ml-[20px] md:h-[200px]">
                <h1 className="text-blue-700 text-[60px] font-extrabold italic md:text-[100px]">Golden</h1>
                <h1 className="text-blue-700 text-[60px]/[50px] font-extrabold italic md:text-[100px]">Cookies</h1>
            </div>

        </div>
    )
}

export default Footer