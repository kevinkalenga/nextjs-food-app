import { NextResponse } from "next/server";
import dbConnect from "@/utils/dbConnect"

import User from "@/model/user"
import bcrypt from "bcrypt"

export async function POST(req){
    
    await dbConnect();
    
    const body = await req.json()

    const {name, email, password} = body
    console.log({name, email, password})

    const hashedPassword = await bcrypt.hash(password, 10)
    console.log("hashPwd: ", hashedPassword)

     try {
            const existingUser = await User.findOne({ email });

            if (existingUser) {
            return NextResponse.json(
                { err: "email  already in use" },
                { status: 500 }
            );
            }

            const hashedPassword = await bcrypt.hash(password, 10);

            const user = await new User({
            name,
            email,
            password: hashedPassword,
            }).save();

            console.log("user", user);

            return NextResponse.json(
            { msg: "user  registered successfully" },
            { status: 200 }
            );
    } catch (error) {
        console.log("error", error);
        return NextResponse.json({ err: error.message }, { status: 500 });
    }
}