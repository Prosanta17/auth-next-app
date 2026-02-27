import { connectDB } from "@/dbConfig/dbConfig";
import User from "@/models/userModel";
import { NextRequest, NextResponse } from "next/server";
import bycrypt from "bcryptjs";
import nodemailer from "nodemailer";

connectDB();

export async function POST(request: NextRequest) {
  try {
    const { email } = await request.json();
    const user = await User.findOne({ email });

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    // Generate reset token and expiry
    const resetToken = await bycrypt.hash(email + Date.now(), 10);
    const resetTokenExpiry = new Date(Date.now() + 3600000); // 1 hour
    user.resetPasswordToken = resetToken;
    user.resetPasswordTokenExpiry = resetTokenExpiry;
    await user.save();

    // Send reset email
    const transport = nodemailer.createTransport({
        host: "sandbox.smtp.mailtrap.io",
        port: 2525,
        auth: {
            user: "7de2309d29d757",
            pass: "413f624f635146"
        }
    });

    const mailOptions = {
        from: "test@example.com",
        to: email,
        subject: "Reset your password",
        html: `<p>Click <a href="${process.env.DOMAIN}/resetpassword?token=${resetToken}">here</a> to reset your password.</p>`
    };

    const mailresponse = await transport.sendMail(mailOptions);
    console.log("Email sent:", mailresponse);
    return NextResponse.json({ message: "Reset link sent to email", status: 200 });

    } catch (error: any) {
        console.error("Error in reset password:", error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}