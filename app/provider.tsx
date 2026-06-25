"use client"
import axios from "axios";
import { useEffect } from "react";
import { useUser } from "@clerk/nextjs";
import { createContext, useState } from "react";
import { UserDetailContext } from "@/context/UserDetailContext";

export type UsersDetail = {
    name: string;
    email: string;
    credits: number;
}

export default function Provider({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {


    const { user } = useUser();
    const [userDetail, setUserDetail] = useState<any>();
    
    useEffect(() => {
        user && CreateNewUser();
    }, [user])
    
    const CreateNewUser = async () => {
        const res = await axios.post('/api/users')
        console.log(res.data);
        setUserDetail(res.data);
    }

    return <div>
        <UserDetailContext.Provider value={{ userDetail, setUserDetail }}>
            {children}
        </UserDetailContext.Provider>
    </div>;

}