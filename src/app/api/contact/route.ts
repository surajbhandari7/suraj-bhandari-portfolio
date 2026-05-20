import nodemailer from "nodemailer";

export async function POST(req: Request) {
  try {
    console.log("========== CONTACT API START ==========");

    // Parse incoming request
    const body = await req.json();

    const { name, email, message } = body;

    console.log("BODY RECEIVED:", body);

    // Environment check
    console.log("EMAIL_USER:", process.env.EMAIL_USER);
    console.log(
      "EMAIL_PASS EXISTS:",
      process.env.EMAIL_PASS ? "YES" : "NO"
    );

    // Create transporter
    const transporter = nodemailer.createTransport({
      service: "gmail",

      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },

      // Windows / SSL Fix
      tls: {
        rejectUnauthorized: false,
      },
    });

    // Verify SMTP
    await transporter.verify();

    console.log("SMTP VERIFIED SUCCESSFULLY");

    // Send Email
    const info = await transporter.sendMail({
      from: process.env.EMAIL_USER,

      to: process.env.EMAIL_USER,

      subject: `Portfolio Contact from ${name}`,

      text: `
New Portfolio Message

-----------------------------------

Name: ${name}

Email: ${email}

Message:
${message}

-----------------------------------
      `,
    });

    console.log("EMAIL SENT SUCCESSFULLY");
    console.log("MESSAGE ID:", info.messageId);

    return Response.json({
      success: true,
      messageId: info.messageId,
    });

  } catch (error: any) {
    console.log("========== EMAIL ERROR ==========");
    console.log(error);

    return Response.json(
      {
        success: false,
        error: error.message,
      },
      { status: 500 }
    );
  }
}