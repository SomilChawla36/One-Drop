const twilio = require('twilio');

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, message: 'Method not allowed.' });
  }

  const accountSid = process.env.TWILIO_ACCOUNT_SID;
  const authToken = process.env.TWILIO_AUTH_TOKEN;
  const fromNumber = process.env.TWILIO_PHONE_NUMBER;
  const toNumber = process.env.EMERGENCY_RECEIVER_PHONE;

  if (!accountSid || !authToken || !fromNumber || !toNumber) {
    return res.status(500).json({
      success: false,
      message: 'Twilio is not configured on the server.',
    });
  }

  try {
    const { group, units, hospital, phone, requiredBy } = req.body || {};
    if (!group || !hospital || !phone) {
      return res.status(400).json({
        success: false,
        message: 'Missing required emergency details.',
      });
    }

    const client = twilio(accountSid, authToken);
    const smsBody =
      process.env.TWILIO_TRIAL_BODY ||
      `URGENT: ${units || 1} unit(s) of ${group} blood needed at ${hospital} (${requiredBy || 'Immediately'}). Contact: ${phone}`;

    const message = await client.messages.create({
      body: smsBody,
      from: fromNumber,
      to: toNumber,
    });

    return res.status(200).json({ success: true, sid: message.sid });
  } catch (err) {
    console.error('Twilio SMS error:', err.message);
    return res.status(500).json({
      success: false,
      message: err.message || 'Failed to send SMS.',
    });
  }
};
