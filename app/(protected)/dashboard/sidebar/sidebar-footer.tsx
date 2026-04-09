import { Settings } from 'lucide-react'
import Image from 'next/image'

export default function SidebarFooter({isExpanded}: {isExpanded: boolean}) {
  return (
        <div className='p-4 border-t border-white/5 space-y-2'>
          <button className='flex items-center w-full h-10 px-3 text-gray-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors group'>
            <Settings size={20} />
            {isExpanded && (
              <span className='ml-3 text-sm font-medium'>Settings</span>
            )}
          </button>

          <div
            className={`flex items-center p-2 rounded-xl transition-colors hover:bg-white/5 cursor-pointer ${!isExpanded && 'justify-center'}`}
          >
            <div className='relative flex-shrink-0'>
              <Image
                width={32}
                height={32}
                src='https://api.dicebear.com/7.x/avataaars/svg?seed=Felix'
                alt='User'
                className='rounded-full bg-zinc-800 border border-white/10'
              />
              <div className='absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-[#0A0A0A] rounded-full' />
            </div>
            {isExpanded && (
              <div className='ml-3 overflow-hidden animate-in fade-in slide-in-from-left-2'>
                <p className='text-sm font-semibold text-white truncate'>
                  Alex Zappa
                </p>
                <p className='text-[10px] text-purple-400 font-bold uppercase tracking-wider'>
                  Pro Plan
                </p>
              </div>
            )}
          </div>
        </div>
  )
}
