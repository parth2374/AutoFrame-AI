"use client"
import React, { useEffect } from 'react'
import { useRouter } from 'next/navigation';
import { SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar';
import axios from "axios";
import AppHeader from '../_components/AppHeader';
import { AppSidebar } from '../_components/AppSidebar';
import { useUser } from '@clerk/nextjs';

function DashboardProvider({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {

    const { user } = useUser();
    const router = useRouter();

    useEffect(() => {

        user && checkUser()

    }, [user])

    useEffect(() => {
        console.log(user)
    }, [user])

    const checkUser = async () => {
        const result = await axios.post('/api/user', {
            userName: user?.fullName,
            userEmail: user?.primaryEmailAddress?.emailAddress
        });
        console.log(result);
    }


    return (
        <SidebarProvider>
            <AppSidebar />
            <main className='w-full'>
                <AppHeader />
                {/* <SidebarTrigger /> */}
                <div className='p-10'>{children}</div>
            </main>
        </SidebarProvider>

    )
}

export default DashboardProvider