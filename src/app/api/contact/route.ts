import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import nodemailer from 'nodemailer';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, message } = body;

    // 1. Validation: Check missing fields
    if (!name || !email || !message) {
      return NextResponse.json(
        { success: false, error: "Please provide name, email, and message." },
        { status: 400 }
      );
    }

    // 2. Database mein save karein (Neon DB)
    const savedData = await prisma.contact.create({
      data: {
        name: String(name),
        email: String(email),
        message: String(message),
      },
    });

    // 3. Email Transport Setup (Aapki .env ke mutabiq)
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        // .env mein aapne EMAILL (double L) likha hai
        user: process.env.EMAILL, 
        // .env mein aapne APP_PASSWORD likha hai
        pass: process.env.APP_PASSWORD, 
      },
    });

    // 4. Email content
    const mailOptions = {
      from: process.env.EMAILL,
      to: process.env.EMAILL, // Aapne dono jagah apni hi email rakhi hai
      subject: `ToyVerse New Message: ${name}`,
      html: `
        <div style="font-family: Arial, sans-serif; border: 2px solid #000; padding: 20px;">
          <h2 style="color: #ca8a04; text-transform: uppercase;">New Inquiry Received</h2>
          <p><strong>From:</strong> ${name} (${email})</p>
          <hr />
          <p><strong>Message:</strong></p>
          <p style="background: #f4f4f4; padding: 10px; border-left: 4px solid #ca8a04;">${message}</p>
          <hr />
          <p style="font-size: 10px; color: #888;">Sent from ToyVerse Admin System</p>
        </div>
      `,
    };

    // 5. Email Send karein
    await transporter.sendMail(mailOptions);

    console.log("Message saved and Email sent:", savedData);

    return NextResponse.json({ 
      success: true, 
      message: "Data saved in DB and Email sent successfully!" 
    });

  } catch (error: any) {
    console.error("Server Error:", error);
    return NextResponse.json(
      { success: false, error: error.message || "Failed to process request" },
      { status: 500 }
    );
  }
}