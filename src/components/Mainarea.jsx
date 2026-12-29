import React from "react";

const Mainarea = () => {
  return (
    <main className="flex-1 min-w-0 min-h-[calc(100vh-5rem)] p-4 sm:p-6 lg:p-8 lg:flex lg:flex-col lg:justify-center">
      {/* Heading */}
      <div className="text-center mb-10">
        <h1 className="text-2xl sm:text-3xl  lg:text-4xl font-bold text-white">
          Drop two songs. Get one party.
        </h1>
        <p className="text-[#b9adc9] mt-3 text-sm">
          Let AI blend your favourite tracks into something amazing.
        </p>
      </div>
      {/* Dj decks */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 ">
        {/* Deck1  */}
        <div className="bg-[#24173d] border border-[#40d5ef]/30 rounded-2xl p-4 sm:p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-[#40d5ef] font-bold text-lg sm:text-xl">
              DECK 01
            </h2>
            <span className="text-xs text-[#40d5ef] bg-[#40d5ef]/10 px-3 py-1 rounded-full">
              TRACK A
            </span>
          </div>
          <div className="flex justify-center mb-6">
            <div className="w-32 h-32 sm:h-40 lg:w-48 lg:h-48  rounded-full bg-[#151020] border-4 border-[#40d5ef] flex items-center justify-center shadow-[0_0_25px_#40d5ef30]">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#40d5ef] flex items-center justify-center">
                <div className="w-4 h-4 rounded-full bg-[#151020]"></div>
              </div>
            </div>
          </div>
          <div className="text-center mb-6">
            <h3 className="text-white font-semibold">Select your first song</h3>
            <p className="text-[#8f829f] text-sm mt-1">
              Choose a track to get started
            </p>
          </div>
          <button className="w-full border border-[#40d5ef] text-[#40d5ef] py-2.5 sm:py-3  rounded-xl hover:bg-[#40d5ef]/10 transition text-sm sm:text-base">
            + Add Song
          </button>
        </div>
        {/* deck 2  */}
        <div className="bg-[#24173d] border border-[#ffa044]/30 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-[#ffa044] font-bold text-xl">DECK 02</h2>

            <span className="text-xs text-[#ffa044] bg-[#ffa044]/10 px-3 py-1 rounded-full">
              TRACK B
            </span>
          </div>
          <div className="flex justify-center mb-6">
            <div className="w-32 h-32 sm:h-40 lg:w-48 lg:h-48  rounded-full bg-[#151020] border-4 border-[#ffa044] flex items-center justify-center shadow-[0_0_25px_#40d5ef30]">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#ffa404] flex items-center justify-center">
                <div className="w-4 h-4 rounded-full bg-[#151020]">
                  {/* nothing */}
                </div>
              </div>
            </div>
          </div>
          <div className="text-center mb-6">
            <h3 className="text-white font-semibold">
              Select your second song
            </h3>
            <p className="text-[#8f829f] text-sm mt-1">
              Choose another track to mix
            </p>
          </div>
          <button className="w-full border border-[#ffa044] text-[#ffa044] py-3 rounded-xl hover:bg-[#ffa044]/10 transition">
            + Add Song
          </button>
        </div>
      </div>
    </main>
  );
};

export default Mainarea;
