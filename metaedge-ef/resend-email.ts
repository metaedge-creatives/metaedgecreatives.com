import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

function wrapInTemplate(htmlContent: string): string {
  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="margin:0;padding:0;background-color:#f4f4f4;font-family:Arial,Helvetica,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f4f4f4;padding:20px 0;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="background-color:#ffffff;border-radius:8px;overflow:hidden;box-shadow:0 2px 8px rgba(0,0,0,0.1);">
          <tr>
            <td style="background-color:#C41E3A;padding:24px 32px;text-align:center;">
              <h1 style="margin:0;color:#ffffff;font-size:24px;font-weight:700;letter-spacing:0.5px;">MetaEdge Creatives</h1>
            </td>
          </tr>
          <tr>
            <td style="padding:32px;">
              ${htmlContent}
            </td>
          </tr>
          <tr>
            <td style="background-color:#1a1a1a;padding:20px 32px;text-align:center;">
              <p style="margin:0;color:#999999;font-size:12px;">© ${new Date().getFullYear()} MetaEdge Creatives. All rights reserved.</p>
              <p style="margin:4px 0 0;color:#999999;font-size:12px;">This is an automated notification.</p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export async function sendNotificationEmail(subject: string, htmlContent: string) {
  if (!process.env.RESEND_API_KEY) {
    console.log("Resend API key not configured, skipping email:", subject);
    return;
  }
  try {
    await resend.emails.send({
      from: "MetaEdge Creatives <info@metaedgecreatives.com>",
      to: "info@metaedgecreatives.com",
      subject,
      html: wrapInTemplate(htmlContent),
    });
  } catch (error) {
    console.error("Failed to send notification email:", error);
  }
}

export async function sendEmailTo(to: string, subject: string, htmlContent: string) {
  try {
    await resend.emails.send({
      from: "MetaEdge Creatives <info@metaedgecreatives.com>",
      to,
      subject,
      html: wrapInTemplate(htmlContent),
    });
  } catch (error) {
    console.error("Failed to send email:", error);
  }
}
