'use client'

import { SidebarTrigger } from '@/components/ui/sidebar'
import React from 'react'
import ProfileAvatar from './ProfileAvatar'
import Image from 'next/image'
import { UserButton } from '@clerk/nextjs'

function AppHeader({ hideSidebar = false }) {
    return (
        <div className='p-4 shadow-sm flex items-center justify-between w-full '>
            {!hideSidebar ? <SidebarTrigger /> :
                <div className='flex items-center gap-2'>
                    <Image src={'/Logo.webp'} alt='logo' width={100} height={100}
                        className='w-[40px] h-[40px] rounded-full' />
                    <h2 className='font-bold text-lg'>AutoFrame AI</h2>
                </div>
            }
            <UserButton />
        </div>
    )
}

export default AppHeader