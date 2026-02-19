import { useState, useEffect } from "react"
import { assets } from "../assets/assets"
import { FaBook, FaLightbulb, FaHeart } from "react-icons/fa";


function Hero({items}) {


    

    

    


    return <div className="mt-10">

        <div className="
    flex flex-col lg:flex-row
    justify-center items-center
    gap-8 lg:gap-20
    bg-cyan-600
    px-4 py-8 lg:px-0 lg:py-0
  ">
    
    <div className="text-center lg:text-left">
      <h1 className="text-3xl lg:text-5xl font-bold text-white mb-4">
        Welcome to Book-Haven
      </h1>

      <p className="text-white text-base lg:text-xl max-w-md lg:max-w-[600px] mx-auto lg:mx-0">
        your online destination for discovering books that inspire, educate, and entertain. 
        Explore a wide collection of titles across different genres and find your next favorite read with ease.
      </p>
    </div>

    <img
      className="w-full max-w-sm lg:w-100 lg:h-90 rounded-2xl"
      src={assets.hero12}
      alt=""
    />

  </div>

         <section className="bg-gray-50  py-20 px-4 lg:px-20">
              
              {/* Hero / Intro */}
              <div className="max-w-4xl mx-auto text-center mb-16">
                <h1 className="text-4xl lg:text-5xl font-bold text-cyan-700 mb-4">
                  About <span className="text-white bg-cyan-600 px-2 py-1 rounded">Book-Haven</span>
                </h1>
                <p className="text-gray-700 text-lg lg:text-xl">
                  Welcome to Book-Haven, your online destination for discovering books that inspire, educate, and entertain.  
                  We are passionate about connecting readers with stories that enrich their minds and hearts.
                </p>
              </div>
        
              {/* Mission / Vision / Values */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                
                {/* Mission */}
                <div className="bg-white p-8 rounded-2xl shadow-lg shadow-cyan-800 flex flex-col items-center text-center hover:scale-105 transition-transform duration-300">
                  <div className="w-16 h-16 flex items-center justify-center mb-4 rounded-full bg-cyan-600 text-white text-2xl">
                    <FaBook />
                  </div>
                  <h2 className="text-xl font-bold mb-2 text-cyan-700">Our Mission</h2>
                  <p className="text-gray-900">
                    To make books accessible to every reader and inspire a lifelong love of reading by providing an extensive collection of titles across all genres.
                  </p>
                </div>
        
                {/* Vision */}
                <div className="bg-white p-8 rounded-2xl shadow-lg shadow-cyan-800 flex flex-col items-center text-center hover:scale-105 transition-transform duration-300">
                  <div className="w-16 h-16 flex items-center justify-center mb-4 rounded-full bg-cyan-600 text-white text-2xl">
                    <FaLightbulb />
                  </div>
                  <h2 className="text-xl font-bold mb-2 text-cyan-700">Our Vision</h2>
                  <p className="text-gray-600">
                    To be the go-to online hub for readers everywhere, creating a community where knowledge, imagination, and ideas thrive.
                  </p>
                </div>
        
                {/* Values */}
                <div className="bg-white p-8 rounded-2xl shadow-lg shadow-cyan-800 flex flex-col items-center text-center hover:scale-105 transition-transform duration-300">
                  <div className="w-16 h-16 flex items-center justify-center mb-4 rounded-full bg-cyan-600 text-white text-2xl">
                    <FaHeart />
                  </div>
                  <h2 className="text-xl font-bold mb-2 text-cyan-700">Our Values</h2>
                  <p className="text-gray-700">
                    Passion, honesty, and inclusivity drive us. We value every reader and strive to create a welcoming environment for discovering stories that matter.
                  </p>
                </div>
        
              </div>
        
              {/* Footer Call-to-Action */}
              <div className="mt-20 text-center">
                <h3 className="text-2xl font-bold text-cyan-700 mb-4">
                  Join the Book-Haven Community
                </h3>
                <p className="text-gray-700 mb-6">
                  Sign up for updates, promotions, and curated book recommendations tailored just for you.
                </p>
                <button className="bg-cyan-600 text-white px-8 py-3 rounded-md hover:bg-cyan-700 transition-colors">
                  Subscribe Now
                </button>
              </div>
        
            </section>

        

        
 




       
        <h1 className="text-3xl text-indigo-600 font-bold mb-8 text-center mt-20">
  Fomous Author's
</h1>

<div className="
  grid grid-cols-1 sm:grid-cols-2 
  lg:flex lg:flex-row
  justify-center 
  gap-6 lg:gap-10
  px-4 lg:px-0
">

  <div className="w-full max-w-[260px] lg:w-65 h-97 place-items-center shadow-xl shadow-gray-400 rounded-2xl relative mx-auto">
    <img
      className="w-[220px] lg:w-55 h-65 rounded-md absolute top-1"
      src="https://i.pinimg.com/1200x/8d/86/88/8d86884663de6ac123887e1f6faa146a.jpg"
      alt=""
    />

    <p className="font-semibold absolute bottom-23 text-xl">
      Michelle Obama
    </p>

    <p className="absolute bottom-5 ml-1 text-sm lg:text-base">
      Oprah Daily Interview with Michelle Obama for Her New Book, The Light We Carry
    </p>
  </div>


  <div className="w-full max-w-65 lg:w-65 h-97 place-items-center shadow-xl shadow-gray-400 rounded-2xl relative mx-auto">
    <img
      className="w-55 lg:w-55 h-65 rounded-md absolute top-1"
      src="https://i.pinimg.com/736x/3b/cd/fb/3bcdfb87b824d96d295602198636e6d6.jpg "
      alt="image"
    />

    <p className="font-semibold absolute bottom-23 text-xl">
      Toni Morrison
    </p>

    <p className="absolute bottom-5 ml-1 text-sm lg:text-base">
      One of my is the possibility of chancing upon a first edition of a beloved author’s
    </p>
  </div>


  <div className="w-full max-w-[260px] lg:w-65 h-97 place-items-center shadow-xl shadow-gray-400 rounded-2xl relative mx-auto">
    <img
      className="w-[220px] lg:w-55 h-65 rounded-md absolute top-1"
      src="https://i.pinimg.com/1200x/d7/87/f6/d787f60679e4d049a3f3e0128b7b4cac.jpg"
      alt=""
    />

    <p className="font-semibold absolute bottom-23 text-xl">
      Betty White
    </p>

    <p className="absolute bottom-5 ml-1 text-sm lg:text-base">
      Lorem ipsum dolor sit amet consectetur adipisicing elit. Odio, cum!
    </p>
  </div>

</div>



        <div className="
  grid grid-cols-1 sm:grid-cols-2 
  lg:flex lg:flex-row
  justify-center 
  gap-6 lg:gap-15 
  mt-20 lg:mt-35 
  px-4 lg:px-0
">

  {/* Card 1 */}
  <div className="w-full max-w-[400px] lg:w-100 h-55 bg-red-700 mb-5 relative p-3 rounded-2xl mx-auto">
    <h1 className="text-2xl lg:text-4xl ml-2 font-bold text-white w-30 absolute top-10 lg:top-15">
      New Release
    </h1>

    <button className="bg-white ml-1 text-red-700 font-bold px-5 absolute bottom-6 lg:bottom-10 rounded-md">
      Shop Now
    </button>

    <img className="w-50 lg:w-70 h-50 lg:h-70 absolute -right-4 lg:-right-8 -top-6 lg:-top-10"
      src={assets.cover14} alt="" />
  </div>


  {/* Card 2 */}
  <div className="w-full max-w-[400px] lg:w-100 h-55 bg-cyan-500 mb-5 p-3 relative rounded-2xl mx-auto">
    <h1 className="text-2xl lg:text-4xl ml-2 font-bold text-white w-60 absolute top-10 lg:top-15">
      Pre-Order Now
    </h1>

    <button className="bg-white ml-1 text-cyan-700 font-bold px-5 absolute bottom-6 lg:bottom-10 rounded-md">
      Shop Now
    </button>

    <img className="w-50 lg:w-70 h-45 lg:h-60 absolute -right-4 lg:-right-8 -top-2 lg:-top-3"
      src={assets.cover13} alt="" />
  </div>


  {/* Card 3 */}
  <div className="w-full max-w-[400px] lg:w-100 h-55 bg-blue-900 mb-5 relative p-3 rounded-2xl mx-auto">
    <h1 className="text-2xl lg:text-4xl ml-2 font-bold text-white w-30 absolute top-10 lg:top-15">
      Top Rated
    </h1>

    <button className="bg-white ml-1 text-blue-900 font-bold px-5 absolute bottom-6 lg:bottom-10 rounded-md">
      Shop Now
    </button>

    <img className="w-50 lg:w-70 h-50 lg:h-70 absolute -right-3 lg:-right-6 -top-6 lg:-top-10"
      src={assets.cover12} alt="" />
  </div>

</div>



{/* Discount Section */}

<div className="
  flex flex-col lg:flex-row
  justify-around items-center
  bg-cyan-600
  mt-12 lg:mt-20
  gap-6 lg:gap-0
  px-4 py-8 lg:px-0 lg:py-0
">

  <img className="w-32 h-32 lg:w-50 lg:h-50" src={assets.dis} alt="" />

  <div className="text-center">
    <h1 className="font-bold text-2xl lg:text-5xl text-white">
      <span className="text-4xl lg:text-6xl">20%</span> discount for each book
    </h1>

    <button className="bg-white mt-5 text-cyan-700 font-bold px-5 hover:bg-cyan-500 hover:text-white rounded-md">
      Shop Now
    </button>
  </div>

  <img className="w-40 h-32 lg:w-60 lg:h-50" src={assets.dis1} alt="" />

</div>



        
    </div>

}

export default Hero