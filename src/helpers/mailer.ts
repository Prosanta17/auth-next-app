import nodemailer from 'nodemailer';
import User from '@/models/userModel';
import bcrypt from "bcryptjs";

export const sendEmail = async ({email, emailType, userId}: any) => {
    try {
        const hashedToken = await bcrypt.hash(userId.toString(), 10);
        if (emailType === "VERIFY") {
            await User.findByIdAndUpdate(userId, { verifyToken: hashedToken, verifyTokenExpiry: Date.now() + 3600000 });
        } else if (emailType === "RESET") {
            await User.findByIdAndUpdate(userId, { resetPasswordToken: hashedToken, resetPasswordTokenExpiry: Date.now() + 3600000 });
        }

        // Looking to send emails in production? Check out our Email API/SMTP product!
        const transport = nodemailer.createTransport({
            host: "sandbox.smtp.mailtrap.io",
            port: 2525,
            auth: {
                user: "7de2309d29d757",
                pass: "413f624f635146"
            }
        });

        const link = emailType === "VERIFY" ? `${process.env.DOMAIN}/verifyemail?token=${hashedToken}` : `${process.env.DOMAIN}/resetpassword?token=${hashedToken}`;

        const mailOptions = {
            from: "test@example.com",
            to: email,
            subject: emailType === "VERIFY" ? "Verify your account" : "Reset your password",
            html: `<p>Click <a href="${process.env.DOMAIN}/verifyemail?token=${link}">here</a> to ${emailType === "VERIFY" ? "verify your account" : "reset your password"}.</p>`
        };

        const mailresponse = await transport.sendMail(mailOptions);
        console.log("Email sent:", mailresponse);
        return mailresponse;
    } catch (error: any) {
        throw new Error(error.message);
    }
}