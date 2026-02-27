import { getDataFromToken } from "@/helpers/getDataFromToken";
import { NextRequest, NextResponse } from "next/server";
import User from "@/models/userModel";
import { connectDB } from "@/dbConfig/dbConfig";

connectDB();

export const GET = async (reqest: NextRequest) => {
    try {
        const userId = getDataFromToken(reqest);
        const user = await User.findOne({_id: userId}).select("-password");
        return NextResponse.json({ message: "User found", user });
    } catch (error: any) {
        return NextResponse.json({ message: error.message }, { status: 500 });
    }
}
