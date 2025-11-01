import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function SunriseName() {
  const [show, setShow] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => setShow(true), 500);
    return () => clearTimeout(timer);
  }, []);

  const handleClick = () => {
    navigate("/home");
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gradient-to-b from-[#00111f] to-[#003366] relative">
      <h1
        className={`text-6xl sm:text-8xl font-extrabold text-yellow-400 transition-all duration-[2000ms] ease-out 
          ${show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-40"}
        `}
      >
        Bharat Fitting
      </h1>

      <button
        onClick={handleClick}
        className="mt-10 px-6 py-3 bg-yellow-400 text-[#00111f] font-semibold text-lg rounded-full hover:bg-yellow-300 transition-all duration-300"
      >
        Go to Next Page
      </button>

      <div className="absolute bottom-0 w-full h-40 bg-gradient-to-t from-[#00111f] to-transparent"></div>
    </div>
  );
}
