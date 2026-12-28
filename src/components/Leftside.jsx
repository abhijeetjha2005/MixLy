import React from 'react'

const Leftside = () => {
  return (
    <aside className='w-60 min-h-[calc(100vh-5rem)] border-r border-[#2b2039] bg-[#190f28] p-5'>
      <div className='flex items-center justify-between mb-6'>
        <h2 className='text-white text-lg font-semibold'>
          Your Mixes
        </h2>
        <button lassName="text-[#b9adc9] text-xl hover:text-white">
          +
        </button>
      </div>
      {/* mix list */}
      <div className='flex flex-col gap-3'>
      <div className='p-3 rounded-xl bg-[#2b1c40] border border-[#49345f]'>
        <p className="text-white text-sm font-medium">
            Weekend Party Mix
        </p>
          <p className="text-[#b9adc9] text-xs mt-1">
            2 songs · Recently created
          </p>
      </div>
      {/* songs created */}
              <div className="p-3 rounded-xl hover:bg-[#241832] transition cursor-pointer">
          <p className="text-[#ddd4e8] text-sm font-medium">
            Chill Vibes
          </p>
          <p className="text-[#8f829f] text-xs mt-1">
            2 songs · Yesterday
          </p>
        </div>

        <div className="p-3 rounded-xl hover:bg-[#241832] transition cursor-pointer">
          <p className="text-[#ddd4e8] text-sm font-medium">
            Late Night Beats
          </p>
          <p className="text-[#8f829f] text-xs mt-1">
            2 songs · 2 days ago
          </p>
        </div>
      </div>
    </aside>
  )
}

export default Leftside