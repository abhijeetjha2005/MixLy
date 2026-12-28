import React from "react";

const Mainarea = () => {
  return (
    <main className="flex-1 min-h-[calc(100vh-5rem)] p-8">
      {/* Heading */}
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-white">
          Drop two songs. Get one party.
        </h1>
        <p className="text-[#b9adc9] mt-3 text-sm">
          Let AI blend your favourite tracks into something amazing.
        </p>
      </div>
      {/* Dj decks */}
      <div className="grid grid-cols-2 gap-6">
        {/* Deck1  */}
        <div className="bg-[#24173d] border border-[#40d5ef]/30 rounded-2xl p-6">
          <div className="flex items-center sm:gap-2 justify-between mb-6">
            <h2 className="text-[#40d5ef] font-bold text-xl">DECK 01</h2>
            <span className="text-xs text-[#40d5ef] bg-[#40d5ef]/10 px-3 py-1 rounded-full">
              TRACK A
            </span>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Mainarea;
