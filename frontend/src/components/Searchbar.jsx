import { FaSearch } from "react-icons/fa";

function Searchbar({ serchitems }) {
  return (
    <div className="flex justify-center mt-20 px-4 lg:px-0">
      <div className="relative w-full max-w-lg">
        <input
          type="text"
          placeholder="Enter your item"
          onChange={serchitems}
          className="w-full h-12 pl-4 pr-12 rounded-2xl border-2 border-gray-300 focus:outline-none focus:ring-2 focus:ring-cyan-600 text-gray-700 placeholder-gray-400"
        />
        <FaSearch className="absolute top-1/2 right-4 -translate-y-1/2 text-gray-500 text-xl cursor-pointer" />
      </div>
    </div>
  );
}

export default Searchbar;
