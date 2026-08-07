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

    const submissionType = mode === 'rfq' ? 'Request For Quote (RFQ)' : 'General Inquiry';
    
    console.log(`[Vercel API] New ${submissionType} received from ${name} (${email})`);

    // OPTIONAL: Send email notification via Resend API if RESEND_API_KEY is configured in Vercel
    if (process.env.RESEND_API_KEY) {
      const emailPayload = {
        from: process.env.NOTIFICATION_FROM_EMAIL || 'onboarding@resend.dev',
        to: process.env.NOTIFICATION_TO_EMAIL || 'info@koteswariengineering.com',
        subject: `[Website Form] ${submissionType} from ${name}`,
        html: `
          <h2>New ${submissionType}</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Company:</strong> ${company || 'N/A'}</p>
          <p><strong>Phone:</strong> ${phone || 'N/A'}</p>
          ${mode === 'rfq' ? `
            <p><strong>Material:</strong> ${material || 'N/A'}</p>
            <p><strong>Batch / Volume:</strong> ${quantity || 'N/A'}</p>
            <p><strong>Attached Drawing:</strong> ${fileName || 'None provided'}</p>
          ` : `
            <p><strong>Subject:</strong> ${subject || 'N/A'}</p>
            <p><strong>Timeline:</strong> ${timeline || 'N/A'}</p>
          `}
          <p><strong>Message / Requirements:</strong></p>
          <blockquote style="background:#f4f4f4; padding:12px; border-left:4px solid #333;">
            ${message.replace(/\n/g, '<br/>')}
          </blockquote>
        `,
      };

      if (fileName && fileData) {
        // fileData format: "data:application/pdf;base64,JVBERi..."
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
      }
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
