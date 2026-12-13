// Inline, table-based delivery rendition of ConsultationNotification for Resend.
const escapeHtml = (value) => String(value ?? '').replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character]));

export default function buildConsultationEmail(inquiry, reference, customer = false) {
  const studioMailbox = 'contact@luxespaces.ae';
  const subject = customer ? 'LuxeSpaces Studio | We received your consultation request' : 'LuxeSpaces Studio | New private consultation enquiry';
  const heading = customer ? `Thank you, ${inquiry.full_name}.` : 'A new private commission';
  const intro = customer
    ? 'We received your consultation enquiry. Our Dubai studio will review your brief and contact you to confirm the meeting time and location.'
    : "A consultation brief has been saved for the studio's review.";
  const escape = escapeHtml;
  const phone = String(inquiry.phone || '').trim();
  const phoneTarget = phone.replace(/[^+\d]/g, '');
  const canCall = /^\+?\d{6,15}$/.test(phoneTarget);
  const callNumber = customer ? '+971509560110' : (canCall ? phoneTarget : '');
  const emailTarget = `mailto:${encodeURIComponent(inquiry.email)}`;
  const scope = String(inquiry.message || '').match(/^Scope: (.+)$/m)?.[1];
  const scale = [inquiry.estimated_sqft ? `${Number(inquiry.estimated_sqft).toLocaleString('en-US')} sq.ft` : '', scope && scope !== 'Not provided' ? scope : ''].filter(Boolean).join(' · ') || 'Not provided';
  const receivedAt = new Date(inquiry.created_at || inquiry.created_date || Date.now());
  const timestamp = receivedAt.toLocaleString('en-GB', { timeZone: 'Asia/Dubai', day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: false }) + ' GST (Dubai)';
  const link = (href, label) => `<a href="${escape(href)}" style="color:#DFBC74;text-decoration:underline;overflow-wrap:anywhere;word-break:break-word;">${escape(label)}</a>`;
  const contact = link(emailTarget, inquiry.email) + '<br />' + (canCall ? link(`tel:${phoneTarget}`, phone) : escape(phone || 'Not provided'));
  const row = (label, value) => `<tr><td style="padding:14px 0;border-bottom:1px solid #544A38;"><p style="margin:0 0 6px;color:#C2BDB4;font-size:11px;letter-spacing:1px;line-height:1.5;">${label}</p><p style="margin:0;color:#F5EEE4;font-size:15px;line-height:1.65;overflow-wrap:anywhere;word-break:break-word;">${value}</p></td></tr>`;
  const button = (href, label) => `<table role="presentation" cellpadding="0" cellspacing="0"><tr><td bgcolor="#DFBC74" style="background-color:#DFBC74;border-radius:2px;mso-padding-alt:14px 28px;"><a href="${escape(href)}" style="background-color:#DFBC74;color:#111313;padding:14px 28px;text-decoration:none;font-family:Inter,Arial,sans-serif;font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;display:inline-block;line-height:1.5;text-align:center;">${escape(label)}</a></td></tr></table>`;
  const replyTarget = customer ? `mailto:${studioMailbox}` : emailTarget;
  const replySubject = encodeURIComponent('LuxeSpaces Studio | Private consultation');
  const replyBody = encodeURIComponent(`\r\n\r\nEnquiry reference: ${reference}`);
  const ctaUrl = `${replyTarget}?subject=${replySubject}&body=${replyBody}`;
  const ctaLabel = customer ? "Email the studio" : 'Reply via Email';
  const brief = escape(inquiry.message || 'No additional brief provided.').replace(/\r?\n/g, '<br />');
  const html = `<!DOCTYPE html>
<html lang="en"><head><meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1" /><meta name="color-scheme" content="dark" /><meta name="supported-color-schemes" content="dark" /><style>:root{color-scheme:dark;supported-color-schemes:dark}</style><title>${escape(subject)}</title></head>
<body style="margin:0;padding:0;background-color:#111313;background-image:linear-gradient(#111313,#111313);color:#F5EEE4;font-family:Inter,Arial,sans-serif;-webkit-text-size-adjust:100%;">
<div style="display:none;max-height:0;overflow:hidden;mso-hide:all;">${escape(intro)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#111313" style="width:100%;background-color:#111313;background-image:linear-gradient(#111313,#111313);"><tr><td align="center" style="padding:28px 12px;">
<!--[if mso]><table role="presentation" width="600" cellpadding="0" cellspacing="0"><tr><td><![endif]-->
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#1C1C1A" style="width:100%;max-width:600px;background-color:#1C1C1A;background-image:linear-gradient(#1C1C1A,#1C1C1A);border:1px solid #544A38;table-layout:fixed;">
<tr><td style="padding:32px 24px 12px;">
<p style="margin:0;color:#DFBC74;font-family:'Playfair Display',Georgia,serif;font-size:28px;line-height:1.3;letter-spacing:5px;">LUXESPACES</p>
<p style="margin:12px 0 20px;color:#C2BDB4;font-size:10px;line-height:1.8;letter-spacing:1.5px;">ARCHITECTURAL DESK · PRIVATE COMMISSION INQUIRY</p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td height="1" bgcolor="#DFBC74" style="height:1px;font-size:1px;line-height:1px;">&nbsp;</td></tr></table>
</td></tr>
<tr><td style="padding:20px 24px;"><h1 style="margin:0;color:#DFBC74;font-family:'Playfair Display',Georgia,serif;font-size:26px;font-weight:400;line-height:1.3;">${escape(heading)}</h1><p style="margin:10px 0 0;color:#C2BDB4;font-size:15px;line-height:1.65;">${escape(intro)}</p></td></tr>
<tr><td style="padding:0 24px 20px;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="width:100%;table-layout:fixed;">
${row('CLIENT NAME', escape(inquiry.full_name))}
${row('DIRECT CONTACT', contact)}
${row('PROPERTY LOCATION / ENCLAVE', escape(inquiry.project_location || 'Not provided'))}
${row('PROJECT SCALE &amp; PROPERTY TYPE', escape(scale))}
${row('BUDGET ALLOCATION', `<span style="color:#DFBC74;">${escape(inquiry.budget_bracket || 'Not estimated')}</span>`)}
</table></td></tr>
<tr><td style="padding:16px 24px 24px;"><h2 style="margin:0 0 12px;color:#DFBC74;font-family:'Playfair Display',Georgia,serif;font-size:20px;font-weight:400;line-height:1.4;">${customer ? "Your project brief" : "Client design notes"}</h2><p style="margin:0;color:#F5EEE4;font-size:15px;line-height:1.8;overflow-wrap:anywhere;word-break:break-word;">${brief}</p></td></tr>
<tr><td style="padding:0 24px 24px;">${button(ctaUrl, ctaLabel)}
${callNumber ? `<table role="presentation" cellpadding="0" cellspacing="0"><tr><td style="padding-top:12px;">${button('tel:' + callNumber, customer ? 'Call the studio now' : 'Call the client now')}</td></tr></table>` : ''}
</td></tr>
<tr><td style="padding:4px 24px 32px;"><p style="margin:0;color:#C2BDB4;font-size:11px;line-height:1.8;overflow-wrap:anywhere;word-break:break-word;">Enquiry reference: ${escape(reference)}<br />Received: ${escape(timestamp)}<br />Private studio correspondence · Dubai</p></td></tr>
</table><!--[if mso]></td></tr></table><![endif]-->
</td></tr></table></body></html>`;
  return { html, subject, timestamp, scale, heading, intro, studioMailbox };
}
