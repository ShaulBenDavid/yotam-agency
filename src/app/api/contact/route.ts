import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { contactData } from '@/constants';
import { leadSourceLabel } from '@/utils/leadSource.utils';

export async function POST(req: Request) {
  try {
    const {
      name,
      email,
      tel,
      message = '',
      purpose = 'תכנון טיול ליפן',
      travelWhen = '',
      tripLength = '',
      passengers = '',
      source,
    } = await req.json();

    const allowedPassengers = [
      ...Array.from({ length: 10 }, (_, i) => String(i + 1)),
      '11 ומעלה',
    ];

    // Message, trip timing and trip length are optional in the form.
    // passengers is required in the form; a missing value is tolerated only so
    // a page loaded before this change can still submit, but any value sent
    // must be one of the form's options.
    if (
      !name ||
      !email ||
      !tel ||
      (passengers && !allowedPassengers.includes(String(passengers)))
    ) {
      return NextResponse.json(
        { success: false, error: 'All fields are required.' },
        { status: 400 }
      );
    }

    const transporter = nodemailer.createTransport({
      host: process.env.NEXT_PUBLIC_SMTP_HOST as string,
      port: parseInt(process.env.NEXT_PUBLIC_SMTP_PORT as string, 10),
      secure: false,
      auth: {
        user: process.env.NEXT_PUBLIC_SMTP_USER,
        pass: process.env.NEXT_PUBLIC_SMTP_PASS,
      },
    });

    const mailOptions = {
      from: `${name} <${email}>`,
      to: contactData.email, // Replace with your email
      subject: `Flysan Contact-us: ${purpose} - ${Date.now()}`,
      text: `שם: ${name}\nאימייל: ${email} \n טלפון: ${tel} \nמטרה: ${purpose}\nמתי טסים: ${travelWhen || 'לא צוין'}\nכמה ימים: ${tripLength || 'לא צוין'}\nמספר נוסעים: ${passengers || 'לא צוין'}\nהודעה: ${message || '—'}\nהגיע מ: ${leadSourceLabel(source)} `,
    };

    await transporter.sendMail(mailOptions);

    return NextResponse.json({
      success: true,
      message: 'איימל נשלח בהצלחה:)',
    });
  } catch (error) {
    console.error('❌ SMTP Error:', error);
    return NextResponse.json(
      { success: false, error: 'מצטערים משהו נכשל, תנסה בבקשה מאוחר יותר..' },
      { status: 500 }
    );
  }
}
