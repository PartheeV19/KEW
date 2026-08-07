export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, error: 'Method Not Allowed' });
  }

  try {
    // Parse input from request body
    const body = req.body || {};
    const { name, email, company, phone, subject, timeline, material, quantity, message, mode, fileName, fileData } = body;

    // Validate required fields
    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields: name, email, and message are required.',
      });
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid email address.',
      });
    }

    const isRfq = mode === 'rfq';
    const submissionType = isRfq ? 'Request For Quote (RFQ)' : 'General Inquiry';
    
    console.log(`[Vercel API] New ${submissionType} received from ${name} (${email})`);

    // Send email notification via Resend API if RESEND_API_KEY environment variable is configured
    if (process.env.RESEND_API_KEY) {
      const recipientEmail = process.env.NOTIFICATION_TO_EMAIL || 'info@koteswariengineering.com';
      const senderEmail = process.env.NOTIFICATION_FROM_EMAIL || 'onboarding@resend.dev';

      const emailPayload = {
        from: senderEmail,
        to: recipientEmail,
        reply_to: email, // Direct reply to the user's email when hitting "Reply" in inbox
        subject: `[${submissionType}] ${name} - ${company ? company : 'Website Inquiry'}`,
        html: `
          <!DOCTYPE html>
          <html>
          <head>
            <meta charset="utf-8">
            <style>
              body { font-family: 'Segoe UI', Arial, sans-serif; background-color: #f4f6f8; margin: 0; padding: 20px; color: #1e293b; }
              .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 8px; overflow: hidden; border: 1px solid #e2e8f0; }
              .header { background: #0f172a; color: #ffffff; padding: 24px; text-align: left; }
              .header h1 { margin: 0; font-size: 20px; font-weight: 600; letter-spacing: -0.5px; }
              .header p { margin: 6px 0 0 0; color: #94a3b8; font-size: 14px; }
              .content { padding: 24px; }
              .badge { display: inline-block; padding: 4px 10px; background: #e0f2fe; color: #0369a1; border-radius: 4px; font-weight: 600; font-size: 12px; margin-bottom: 16px; text-transform: uppercase; }
              .table { width: 100%; border-collapse: collapse; margin-bottom: 20px; }
              .table td { padding: 10px 12px; border-bottom: 1px solid #f1f5f9; font-size: 14px; }
              .table td.label { font-weight: 600; color: #64748b; width: 35%; background: #f8fafc; }
              .message-box { background: #f8fafc; border-left: 4px solid #0284c7; padding: 16px; border-radius: 0 6px 6px 0; margin-top: 12px; }
              .message-box h4 { margin: 0 0 8px 0; font-size: 13px; color: #475569; text-transform: uppercase; }
              .message-box p { margin: 0; font-size: 14px; line-height: 1.6; white-space: pre-line; color: #0f172a; }
              .footer { background: #f8fafc; padding: 16px 24px; text-align: center; border-top: 1px solid #e2e8f0; font-size: 12px; color: #94a3b8; }
            </style>
          </head>
          <body>
            <div class="container">
              <div class="header">
                <h1>Koteswari Engineering Works</h1>
                <p>New website lead received</p>
              </div>
              <div class="content">
                <span class="badge">${submissionType}</span>
                <table class="table">
                  <tr>
                    <td class="label">Full Name</td>
                    <td><strong>${name}</strong></td>
                  </tr>
                  <tr>
                    <td class="label">Email Address</td>
                    <td><a href="mailto:${email}">${email}</a></td>
                  </tr>
                  <tr>
                    <td class="label">Phone</td>
                    <td>${phone ? phone : '<em>Not provided</em>'}</td>
                  </tr>
                  <tr>
                    <td class="label">Company</td>
                    <td>${company ? company : '<em>Not provided</em>'}</td>
                  </tr>
                  ${isRfq ? `
                    <tr>
                      <td class="label">Material Specification</td>
                      <td><strong>${material || 'Not specified'}</strong></td>
                    </tr>
                    <tr>
                      <td class="label">Batch / Volume</td>
                      <td><strong>${quantity || 'Not specified'}</strong></td>
                    </tr>
                    <tr>
                      <td class="label">Drawing File</td>
                      <td>${fileName ? `📎 <strong>${fileName}</strong> (Attached)` : '<em>No drawing attached</em>'}</td>
                    </tr>
                  ` : `
                    <tr>
                      <td class="label">Subject</td>
                      <td>${subject ? subject : 'General Inquiry'}</td>
                    </tr>
                    <tr>
                      <td class="label">Required Timeline</td>
                      <td>${timeline ? timeline : 'Not specified'}</td>
                    </tr>
                  `}
                </table>

                <div class="message-box">
                  <h4>Requirement Details / Notes</h4>
                  <p>${message}</p>
                </div>
              </div>
              <div class="footer">
                This lead was captured by your website contact form hosted on Vercel.<br/>
                Hit <strong>Reply</strong> in your email client to respond directly to ${email}.
              </div>
            </div>
          </body>
          </html>
        `,
      };

      if (fileName && fileData) {
        // Extract base64 content
        const base64Content = fileData.includes(',') ? fileData.split(',')[1] : fileData;
        emailPayload.attachments = [
          {
            filename: fileName,
            content: base64Content,
          },
        ];
      }

      const resendResponse = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${process.env.RESEND_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(emailPayload),
      });

      if (!resendResponse.ok) {
        const errorData = await resendResponse.json();
        console.error('[Resend Error]', errorData);
      } else {
        console.log(`[Resend Success] Email sent to ${recipientEmail}`);
      }
    } else {
      console.warn('[Vercel API] RESEND_API_KEY is not set. Submission logged to console only.');
    }

    return res.status(200).json({
      success: true,
      message: `${submissionType} received successfully. Our team will get back to you shortly.`,
    });
  } catch (error) {
    console.error('[API Error]', error);
    return res.status(500).json({
      success: false,
      error: 'An internal server error occurred while processing your request.',
    });
  }
}
