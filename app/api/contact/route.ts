import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'

const TO_EMAIL = 'aishwaryamahesh2007@gmail.com'

export async function POST(request: NextRequest) {
  try {
    const { name, email, message } = await request.json() as {
      name?: string
      email?: string
      message?: string
    }

    if (!name || !email || !message) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }
    if (!email.includes('@')) {
      return NextResponse.json({ error: 'Invalid email address' }, { status: 400 })
    }

    // If RESEND_API_KEY is set, send a real email notification
    const apiKey = process.env.RESEND_API_KEY
    if (apiKey) {
      const resend = new Resend(apiKey)
      await resend.emails.send({
        from: 'Portfolio Chat <onboarding@resend.dev>', // TODO: replace with verified domain sender once you add a domain in Resend
        to: TO_EMAIL,
        replyTo: email,
        subject: `💬 New message from ${name} – Portfolio`,
        html: `
          <div style="font-family:sans-serif;max-width:600px;margin:0 auto">
            <h2 style="color:#3b5bdb">New portfolio message</h2>
            <table style="width:100%;border-collapse:collapse">
              <tr><td style="padding:8px 0;color:#666;width:80px"><b>From</b></td><td style="padding:8px 0">${name}</td></tr>
              <tr><td style="padding:8px 0;color:#666"><b>Email</b></td><td style="padding:8px 0"><a href="mailto:${email}">${email}</a></td></tr>
              <tr><td style="padding:8px 0;color:#666;vertical-align:top"><b>Message</b></td><td style="padding:8px 0;white-space:pre-wrap">${message}</td></tr>
            </table>
            <hr style="margin:24px 0;border:none;border-top:1px solid #eee"/>
            <p style="color:#999;font-size:12px">Sent from your portfolio chat widget at ${new Date().toUTCString()}</p>
          </div>
        `,
      })
    } else {
      // Fallback: log to console (dev mode or no API key set)
      console.log('[portfolio] Contact form submission:', { name, email, message, timestamp: new Date().toISOString() })
    }

    return NextResponse.json(
      { success: true, message: 'Message received!' },
      { status: 200 }
    )
  } catch (error) {
    console.error('[portfolio] Contact route error:', error)
    return NextResponse.json(
      { error: 'Failed to process your message. Please try again.' },
      { status: 500 }
    )
  }
}
