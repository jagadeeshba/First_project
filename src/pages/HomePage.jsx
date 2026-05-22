import React from "react";
import { Link } from "react-router-dom";

const HomePage = () => {
  return (
    <section
      className="
        relative
        w-full
        min-h-screen
        flex
        items-center
        justify-center
        text-center
        px-4
        sm:px-6
        lg:px-10
        pt-[180px]
        lg:pt-[100px]
      "
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1920&auto=format&fit=crop')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-black/50"></div>

      <div className="relative z-10 max-w-[1100px] w-full">
        <h1
          className="
            text-white
            font-extrabold
            leading-tight
            drop-shadow-lg
            text-[34px]
            sm:text-[48px]
            md:text-[60px]
            lg:text-[78px]
            xl:text-[92px]
          "
        >
          Taste the Love of Home
          <br />
          with Vennela's Family Foods
        </h1>

        <p
          className="
            text-white
            mt-5
            leading-relaxed
            mx-auto
            max-w-[900px]
            text-[15px]
            sm:text-[18px]
            md:text-[22px]
            lg:text-[30px]
          "
        >
          Authentic, homemade Pickles, Powders,
          Spices, Snacks, and Sweets crafted
          with tradition and care.
        </p>

        <Link to="/shop">
          <button
            className="
              mt-8
              bg-yellow-400
              hover:bg-yellow-500
              transition
              text-white
              font-bold
              px-8
              py-3
              sm:px-10
              sm:py-4
              text-sm
              sm:text-lg
              shadow-lg
            "
          >
            Shop Now
          </button>
        </Link>
      </div>
    </section>
  );
};

export default HomePage;