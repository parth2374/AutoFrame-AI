"use client"
import { useAuthContext } from '@/app/provider'
import axios from 'axios';
import React, { useEffect, useState } from 'react'
import DesignCard from './_components/DesignCard';
import { RECORD } from '@/app/view-code/[uid]/page';
import { useUser } from '@clerk/nextjs';
import { Loader2 } from 'lucide-react';

function Designs() {

    const { user } = useUser();
    const [wireframeList, setWireframeList] = useState([]);
    const [loading, setLoading] = useState(false)
    useEffect(() => {
        user && GetAllUserWireframe();
    }, [user])

    const GetAllUserWireframe = async () => {
        setLoading(true)
        const result = await axios.get('/api/wireframe-to-code?email='
            + user?.primaryEmailAddress?.emailAddress);
        console.log(result.data);
        setWireframeList(result.data);
        setLoading(false)
    }

    return (
        <div>
            <h2 className='font-bold text-2xl'>Wireframe & Codes</h2>

            {wireframeList.length > 0 ?
            loading ?
                <div className='h-screen flex items-center justify-center'>
                    <Loader2 className='animate-spin' />
                </div>
                :
                <div className='grid grid-cols-2 lg:grid-cols-3 gap-7 mt-10'>
                    {wireframeList?.map((item: RECORD, index) => (
                        <DesignCard key={index} item={item} />
                    ))}
                </div>
            :
            <>
            <p className='mt-20 text-2xl flex justify-center w-full'>No designs currently!</p>
            </>  
        }

        </div>
    )
}

export default Designs