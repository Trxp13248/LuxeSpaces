import buildConsultationEmail from './emailTemplate.js';

export function notifyConcierge(inquiry, reference) {
  return Promise.all([
    sendNotification(inquiry, reference, false),
    sendNotification(inquiry, reference, true),
  ]);
}

async function sendNotification(inquiry, reference, customer, retry = true) {
  const retrySend = async () => {
    await new Promise(resolve => setTimeout(resolve, 1500));
    return sendNotification(inquiry, reference, customer, false);
  };
  try {
    const { html, subject, timestamp, scale, heading, intro, studioMailbox } = buildConsultationEmail(inquiry, reference, customer);
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
        'Idempotency-Key': `inquiry-${inquiry.id}${customer ? '-customer' : ''}`,
      },
      body: JSON.stringify({
        from: process.env.STUDIO_EMAIL_FROM,
        to: [customer ? inquiry.email : process.env.STUDIO_EMAIL_TO],
        reply_to: customer ? studioMailbox : inquiry.email,
        subject,
        html,
        text: [
          heading,
          intro,
          '',
          `Reference: ${reference}`,
          `Name: ${inquiry.full_name}`,
          `Email: ${inquiry.email}`,
          `Phone: ${inquiry.phone || 'Not provided'}`,
          `Location: ${inquiry.project_location}`,
          `Project scale & property type: ${scale}`,
          `Budget: ${inquiry.budget_bracket || 'Not estimated'}`,
          `Received: ${timestamp}`,
          '', inquiry.message,
        ].join('\n'),
      }),
      signal: AbortSignal.timeout(15000),
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok || !result.id) {
      console.error('Concierge notification failed', response.status, result.name || 'provider_error');
      if (retry && (response.status === 429 || response.status >= 500)) return retrySend();
      return { status: 'failed', reason: result.name || 'http_' + response.status };
    }
    return { status: 'accepted', id: result.id };
  } catch (error) {
    if (retry) return retrySend();
    const reason = error.cause?.code || error.name;
    console.error('Concierge notification failed', reference, reason);
    return { status: 'failed', reason };
  }
}
