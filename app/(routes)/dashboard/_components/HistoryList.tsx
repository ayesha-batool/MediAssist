"use client";

import Image from "next/image";
import { useState } from "react";

export default function HistoryList() {
    const [historyList, setHistoryList] = useState([]);
    return (
        <div>
            {historyList.length==0?
            <div className="flex flex-col items-center justify-center">
                <Image src="/medical-assistance.png" alt="Empty State" width={100} height={100} />
            <h2 className="font-bold text-xl">No recent Consultation</h2>
            <p>It looks like u haven't had any doctors yet.</p>
            </div>:
            <div>List</div>
            }
        </div>
    )
}