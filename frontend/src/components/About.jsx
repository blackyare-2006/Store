import { FaBook, FaLightbulb, FaHeart } from "react-icons/fa";
import Header from "./Header";
import Content from "./Contant";

export default function AboutUs() {
  return (
    
    <section className="bg-gray-50  py-20 px-4 mt-10 lg:px-20">

        <Header/>
       
      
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
      <div className="mt-20 text-center mb-20">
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

       <Content/>

    </section>
  );
}
