import { NextRequest } from "next/server";
import { Resend } from "resend";

export async function POST(request: NextRequest) {
  try {
    const { name, email, scope, brief } = await request.json();

    // Server-side validation
    if (!name || !name.trim()) {
      return Response.json({ error: "Full name is required." }, { status: 400 });
    }
    if (!email || !email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return Response.json({ error: "A valid business email is required." }, { status: 400 });
    }
    if (!scope) {
      return Response.json({ error: "Project scope is required." }, { status: 400 });
    }
    if (!brief || brief.trim().length < 15) {
      return Response.json({ error: "Please provide a more detailed brief (minimum 15 characters)." }, { status: 400 });
    }

    const apiKey = process.env.RESEND_API_KEY;
    const fromEmail = process.env.FROM_EMAIL || "AikiTech Labs <onboarding@resend.dev>";
    const adminEmail = process.env.ADMIN_RECEIVER_EMAIL;

    // Generate unique intake acknowledgement ID
    const ackId = `AT-INTAKE-${Math.floor(100000 + Math.random() * 900000)}`;

    // If Resend API Key is missing or placeholder, run in fallback log mode
    if (!apiKey || apiKey === "re_placeholder_key") {
      console.warn("Resend API key is not configured. Running in DEV Simulation Mode.");
      console.log("=== INTAKE SUBMISSION DETAILS ===");
      console.log(`ID: ${ackId}`);
      console.log(`Name: ${name}`);
      console.log(`Email: ${email}`);
      console.log(`Scope: ${scope}`);
      console.log(`Brief: ${brief}`);
      console.log("=================================");

      return Response.json({
        success: true,
        ackId,
        message: "Submission processed (DEV simulation mode - configure RESEND_API_KEY for actual email sending)."
      });
    }

    const resend = new Resend(apiKey);

    // Prepare HTML templates (Dark themes matching AikiTech aesthetic)
    const adminHtml = `
      <div style="font-family: Courier New, monospace, sans-serif; background-color: #09090b; color: #e4e4e7; padding: 30px; border: 1px solid #27272a; border-radius: 8px; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #f59e0b; border-bottom: 1px solid #27272a; padding-bottom: 10px; font-size: 18px; letter-spacing: 1px; margin-top: 0;">[AIKITECH LABS // NEW INTAKE BRIEF]</h2>
        <table style="width: 100%; border-collapse: collapse; margin-top: 20px;">
          <tr>
            <td style="padding: 8px 0; color: #a1a1aa; font-weight: bold; width: 140px; vertical-align: top; font-size: 13px;">CLIENT NAME:</td>
            <td style="padding: 8px 0; color: #ffffff; font-size: 13px;">${name}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #a1a1aa; font-weight: bold; width: 140px; vertical-align: top; font-size: 13px;">BUSINESS EMAIL:</td>
            <td style="padding: 8px 0; color: #ffffff; font-size: 13px;"><a href="mailto:${email}" style="color: #f59e0b; text-decoration: none;">${email}</a></td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #a1a1aa; font-weight: bold; width: 140px; vertical-align: top; font-size: 13px;">PROJECT SCOPE:</td>
            <td style="padding: 8px 0; color: #ffffff; text-transform: uppercase; font-size: 13px;">${scope}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #a1a1aa; font-weight: bold; width: 140px; vertical-align: top; font-size: 13px;">INTAKE ID:</td>
            <td style="padding: 8px 0; color: #10b981; font-weight: bold; font-size: 13px;">${ackId}</td>
          </tr>
        </table>
        <div style="margin-top: 25px; border-top: 1px dashed #27272a; padding-top: 15px;">
          <h3 style="color: #a1a1aa; font-size: 13px; margin-bottom: 10px; letter-spacing: 0.5px;">PROJECT BRIEF:</h3>
          <div style="background-color: #18181b; border: 1px solid #27272a; padding: 15px; border-radius: 4px; color: #f4f4f5; line-height: 1.6; white-space: pre-wrap; font-size: 13px;">${brief}</div>
        </div>
        <div style="margin-top: 30px; font-size: 10px; color: #71717a; text-align: center; border-top: 1px solid #27272a; padding-top: 15px;">
          SYSTEM TELEMETRY: TLS 1.3 // AES_256_GCM // SECURE PORTAL
        </div>
      </div>
    `;

    const userHtml = `
      <div style="font-family: Courier New, monospace, sans-serif; background-color: #09090b; color: #e4e4e7; padding: 30px; border: 1px solid #27272a; border-radius: 8px; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #f59e0b; border-bottom: 1px solid #27272a; padding-bottom: 10px; font-size: 18px; letter-spacing: 1px; margin-top: 0;">[AIKITECH LABS // INTAKE CONFIRMATION]</h2>
        <p style="font-size: 13px; line-height: 1.6; color: #d4d4d8;">Hello ${name},</p>
        <p style="font-size: 13px; line-height: 1.6; color: #d4d4d8;">We have successfully received your project intake brief. A systems architect will review your requirements and reach out to you shortly.</p>
        
        <div style="background-color: #18181b; border: 1px solid #27272a; padding: 15px; border-radius: 4px; margin: 20px 0; font-size: 12px;">
          <div style="color: #a1a1aa; margin-bottom: 5px; font-weight: bold;">// TRANSMISSION SUMMARY</div>
          <div style="margin: 4px 0;"><strong>Intake ID:</strong> <span style="color: #10b981;">${ackId}</span></div>
          <div style="margin: 4px 0;"><strong>Scope:</strong> ${scope}</div>
          <div style="margin: 4px 0;"><strong>Status:</strong> Processing</div>
        </div>

        <p style="font-size: 12px; color: #a1a1aa; line-height: 1.5;">If you need to make changes to your request before we call, please reply directly to this email or contact us at <a href="mailto:contact@aikitechlabs.com" style="color: #f59e0b; text-decoration: none;">contact@aikitechlabs.com</a> citing your Intake ID.</p>
        
        <div style="margin-top: 30px; font-size: 10px; color: #71717a; border-top: 1px solid #27272a; padding-top: 15px; text-align: center;">
          Thank you for choosing AikiTech Labs.<br/>
          <span style="font-size: 8px; color: #52525b; margin-top: 5px; display: inline-block;">This email is compliance-verified under NITDA/NDPA guidelines.</span>
        </div>
      </div>
    `;

    // 1. Send intake brief notification to admin (personal Gmail)
    let adminEmailResult = null;
    if (adminEmail) {
      adminEmailResult = await resend.emails.send({
        from: fromEmail,
        to: adminEmail,
        replyTo: email,
        subject: `[Project Intake] ${scope} - ${name}`,
        html: adminHtml,
      });
      if (adminEmailResult.error) {
        console.error("Resend admin email error:", adminEmailResult.error);
      }
    } else {
      console.warn("ADMIN_RECEIVER_EMAIL is not configured. Admin notification was not sent.");
    }

    // 2. Send confirmation email to the user (the submitter)
    let userEmailResult = null;
    try {
      userEmailResult = await resend.emails.send({
        from: fromEmail,
        to: email,
        subject: `We've received your project intake brief - AikiTech Labs`,
        html: userHtml,
      });
      if (userEmailResult.error) {
        console.error("Resend user email error:", userEmailResult.error);
      }
    } catch (err: any) {
      console.error("Failed to send confirmation email to user. This is common when testing with a Resend sandbox account.", err);
    }

    return Response.json({
      success: true,
      ackId,
      adminEmailSent: !adminEmailResult?.error,
      userEmailSent: !userEmailResult?.error,
      message: "Intake registered successfully."
    });

  } catch (error: any) {
    console.error("Error processing contact intake route:", error);
    return Response.json(
      { error: "Internal server error. Failed to process intake." },
      { status: 500 }
    );
  }
}
