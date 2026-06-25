import { currentUser } from "@clerk/nextjs/server";
import { NextRequest, NextResponse } from "next/server";
import { db } from "@/config/db";
import { eq } from "drizzle-orm";
import { usersTable } from "@/config/schema";
export async function POST(req: NextRequest) {
    const user = await currentUser();
    try {
        const users = await db.select().from(usersTable).where(eq(usersTable.email, user?.primaryEmailAddress?.emailAddress));
        if (users.length === 0) {
            const result = await db.insert(usersTable).values({
                name: user?.fullName,
                email: user?.primaryEmailAddress?.emailAddress,
                credits: 10, // Default credits for new users
            }).returning({usersTable});
            return NextResponse.json(result[0]?.usersTable);
        }
        return NextResponse.json(users[0])

    } catch (error) {
        console.error('Error creating user:', error);
        return new Response(JSON.stringify({ message: 'Error creating user' }), {
            status: 500,
            headers: {
                'Content-Type': 'application/json',
            },
        });
    }


}