import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'

const TO_EMAIL = 'aishwaryamahesh2007@gmail.com'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json() as {
      name?: string
      email?: string
      message?: string
      subject?: string
    }

    const { name, email, message, subject } = body

    if (!name || !email || !message) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }
    if (!email.includes('@')) {
      return NextResponse.json({ error: 'Invalid email address' }, { status: 400 })
    }

    const isWidget = email.includes('chatwidget') || email.includes('portfolio.local')
    const displayEmail = isWidget ? '(sent via chat widget – no email provided)' : email
    const replyTo = isWidget ? TO_EMAIL : email
    const subjectLine = subject
      ? `💬 [${subject}] New message from ${name} – Portfolio`
      : `💬 New message from ${name} – Portfolio`

    const apiKey = process.env.RESEND_API_KEY
    if (apiKey) {
      const resend = new Resend(apiKey)
      const { error } = await resend.emails.send({
        from: 'Portfolio Chat <onboarding@resend.dev>', // TODO: replace with verified domain once added in Resend
        to: TO_EMAIL,
        replyTo,
        subject: subjectLine,
        html: `
          <div style="font-family:Inter,sans-serif;max-width:600px;margin:0 auto;background:#f9fafb;padding:0">
            <div style="background:linear-gradient(135deg,#4f46e5,#7c3aed);padding:28px 32px;border-radius:12px 12px 0 0">
              <h2 style="color:#fff;margin:0;font-size:20px;font-weight:700">💬 New Portfolio Message</h2>
              <p style="color:rgba(255,255,255,0.8);margin:4px 0 0;font-size:13px">Someone reached out through your portfolio</p>
            </div>
            <div style="background:#fff;padding:28px 32px;border:1px solid #e5e7eb;border-top:none">
              <table style="width:100%;border-collapse:collapse">
                <tr>
                  <td style="padding:10px 0;color:#6b7280;font-size:13px;width:90px;vertical-align:top"><b>From</b></td>
                  <td style="padding:10px 0;font-size:14px;color:#111827;font-weight:600">${name}</td>
                </tr>
                <tr style="border-top:1px solid #f3f4f6">
                  <td style="padding:10px 0;color:#6b7280;font-size:13px;vertical-align:top"><b>Email</b></td>
                  <td style="padding:10px 0;font-size:14px;color:#111827">${isWidget ? displayEmail : `<a href="mailto:${email}" style="color:#4f46e5">${email}</a>`}</td>
                </tr>
                ${subject ? `
                <tr style="border-top:1px solid #f3f4f6">
                  <td style="padding:10px 0;color:#6b7280;font-size:13px;vertical-align:top"><b>Category</b></td>
                  <td style="padding:10px 0"><span style="display:inline-block;padding:3px 10px;background:#ede9fe;color:#6d28d9;border-radius:999px;font-size:12px;font-weight:600">${subject}</span></td>
                </tr>` : ''}
                <tr style="border-top:1px solid #f3f4f6">
                  <td style="padding:10px 0;color:#6b7280;font-size:13px;vertical-align:top"><b>Message</b></td>
                  <td style="padding:10px 0;font-size:14px;color:#111827;line-height:1.6;white-space:pre-wrap">${message}</td>
                </tr>
              </table>
              ${!isWidget ? `
              <div style="margin-top:24px">
                <a href="mailto:${email}?subject=Re: Your portfolio message" style="display:inline-block;padding:10px 20px;background:#4f46e5;color:#fff;border-radius:8px;text-decoration:none;font-size:13px;font-weight:600">↩ Reply to ${name}</a>
              </div>` : ''}
            </div>
            <div style="padding:16px 32px;text-align:center">
              <p style="color:#9ca3af;font-size:11px;margin:0">Sent from your portfolio chat · ${new Date().toUTCString()}</p>
            </div>
          </div>
        `,
      })
      if (error) {
        console.error('[portfolio] Resend error:', JSON.stringify(error))
        return NextResponse.json({ error: 'Email delivery failed' }, { status: 500 })
      }
    } else {
      console.log('[portfolio] Contact submission (no Resend key):', { name, email, subject, message, ts: new Date().toISOString() })
    }

    return NextResponse.json({ success: true }, { status: 200 })
  } catch (error) {
    console.error('[portfolio] Contact route error:', error)
    return NextResponse.json({ error: 'Failed to process your message.' }, { status: 500 })
  }
}
