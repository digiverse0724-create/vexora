import { NextRequest, NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

export async function POST(req: NextRequest) {
  try {
    const { name, email, phone, company, service, budget, message } = await req.json()

    if (!name || !email || !service || !message) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    // Strip spaces from App Password (Google shows it with spaces like "abcd efgh ijkl mnop")
    const smtpHost = process.env.SMTP_HOST || 'smtp.gmail.com'
    const smtpPort = Number(process.env.SMTP_PORT || 587)
    const smtpPass = (process.env.SMTP_PASS || '').replace(/\s+/g, '')
    const smtpUser = (process.env.SMTP_USER || '').trim()
    const recipientEmail = (process.env.CONTACT_TO_EMAIL || smtpUser).trim()

    if (!smtpUser || !smtpPass || smtpUser === 'your.gmail@gmail.com') {
      return NextResponse.json(
        { error: 'SMTP is not configured. Set SMTP_USER and SMTP_PASS in .env.local.' },
        { status: 500 }
      )
    }

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
      requireTLS: smtpPort === 587,
      connectionTimeout: 15000,
      greetingTimeout: 10000,
    })

    // Verify connection before sending
    await transporter.verify()

    const html = `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; background: #f4f6f9; margin: 0; padding: 20px; }
          .wrapper { max-width: 600px; margin: 0 auto; background: #fff; border-radius: 12px; overflow: hidden; box-shadow: 0 2px 16px rgba(0,0,0,0.1); }
          .header { background: linear-gradient(135deg, #020c17, #0050aa); padding: 28px 32px; }
          .header h1 { color: #fff; margin: 0; font-size: 20px; }
          .header p  { color: rgba(0,200,240,0.8); margin: 6px 0 0; font-size: 13px; }
          .body { padding: 32px; }
          .row { display: flex; gap: 24px; margin-bottom: 20px; flex-wrap: wrap; }
          .field { flex: 1; min-width: 200px; }
          .label { font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.1em; color: #888; margin-bottom: 4px; }
          .value { font-size: 15px; color: #1a1a2e; font-weight: 500; }
          .badge { display: inline-block; background: #e0f7ff; color: #0050aa; padding: 4px 12px; border-radius: 100px; font-size: 13px; font-weight: 600; }
          .msg { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; font-size: 14px; color: #333; line-height: 1.7; white-space: pre-wrap; margin-top: 6px; }
          .divider { height: 1px; background: #e2e8f0; margin: 20px 0; }
          .footer { background: #f8fafc; padding: 16px 32px; font-size: 12px; color: #aaa; text-align: center; }
          a { color: #0050aa; }
        </style>
      </head>
      <body>
        <div class="wrapper">
          <div class="header">
            <h1>New Project Inquiry - VEXORA</h1>
            <p>Submitted via vexorasystem.com contact form</p>
          </div>
          <div class="body">
            <div class="row">
              <div class="field"><div class="label">Name</div><div class="value">${name}</div></div>
              <div class="field"><div class="label">Email</div><div class="value"><a href="mailto:${email}">${email}</a></div></div>
            </div>
            <div class="row">
              <div class="field"><div class="label">Phone</div><div class="value">${phone || '-'}</div></div>
              <div class="field"><div class="label">Company</div><div class="value">${company || '-'}</div></div>
            </div>
            <div class="divider"></div>
            <div style="margin-bottom:16px;"><div class="label">Service Required</div><div style="margin-top:6px;"><span class="badge">${service}</span></div></div>
            <div style="margin-bottom:16px;"><div class="label">Estimated Budget</div><div class="value" style="margin-top:4px;">${budget || 'Not specified'}</div></div>
            <div class="divider"></div>
            <div><div class="label">Project Details</div><div class="msg">${message}</div></div>
          </div>
          <div class="footer">Sent from Vexora contact form | info@vexorasystem.com</div>
        </div>
      </body>
      </html>
    `

    // Send to your inbox
    await transporter.sendMail({
      from: `"Vexora Website" <${smtpUser}>`,
      to: recipientEmail,
      replyTo: email,
      subject: `New Inquiry: ${service} - from ${name}`,
      html,
    })

    // Auto-reply to sender
    await transporter.sendMail({
      from: `"Vexora" <${smtpUser}>`,
      to: email,
      subject: `We received your message, ${name}!`,
      html: `
        <div style="font-family:Arial,sans-serif;max-width:520px;margin:30px auto;background:#020c17;color:#eef6ff;border-radius:12px;overflow:hidden;">
          <div style="padding:28px 32px;background:linear-gradient(135deg,#020c17,#0050aa);">
            <h2 style="margin:0;color:#fff;font-size:18px;">Thanks, ${name}!</h2>
            <p style="color:rgba(0,200,240,0.7);margin:6px 0 0;font-size:13px;">Your inquiry has been received.</p>
          </div>
          <div style="padding:28px 32px;">
            <p style="color:rgba(140,195,225,0.8);line-height:1.7;font-size:14px;">
              We'll review your project details and get back to you at
              <strong style="color:#00c8f0;">${email}</strong> within 24 hours
              with a clear plan and pricing.
            </p>
            <p style="color:rgba(140,195,225,0.6);font-size:13px;margin-top:16px;">
              In the meantime, reach us directly:<br/>
              <strong style="color:#eef6ff;">info@vexorasystem.com</strong><br/>
              <strong style="color:#eef6ff;">+91 93921 29930</strong>
            </p>
          </div>
          <div style="padding:14px 32px;background:rgba(0,80,170,0.1);font-size:11px;color:rgba(140,195,225,0.4);text-align:center;">
            Vexora Digital Innovation Solutions | Hyderabad, India
          </div>
        </div>
      `,
    })

    return NextResponse.json({ success: true })
  } catch (err: unknown) {
    console.error('Contact API error:', err)

    // Return specific error message for debugging
    const message = err instanceof Error ? err.message : 'Unknown error'
    return NextResponse.json(
      { error: 'Failed to send email', detail: message },
      { status: 500 }
    )
  }
}