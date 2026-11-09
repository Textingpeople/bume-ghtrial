// Single source of truth for the GH Trial SMS program.
// Import these everywhere SMS program details are displayed (signup consent,
// /sms-terms, /sms-compliance, Terms §SMS, Privacy §SMS) so the message
// list, disclosures, and sample messages stay word-for-word identical.

export const SMS_PROGRAM_NAME = 'GH Trial Account Alerts';

/** Exact message type list — word for word everywhere. */
export const SMS_MESSAGE_TYPES = [
  'Enrollment and account confirmations',
  'Verification codes',
  'Account security and sign-in alerts',
  'Automated reminders for dates and checklist items you add in your account',
  'Service and account updates',
] as const;

export const SMS_NOT_INCLUDED =
  'Not included: marketing or promotional messages, and no legal advice by text.';

export const SMS_PRIVACY_NOTE =
  'For your privacy, GH Trial does not send details of your legal questions by text.';

/** Exact disclosure list — word for word everywhere. */
export const SMS_DISCLOSURES = [
  'Message frequency varies',
  'Message and data rates may apply',
  'Reply STOP to opt out',
  'Reply START to resubscribe',
  'Reply HELP for help',
  'Consent is not a condition of purchase',
  'No mobile information will be shared with or sold to third parties or affiliates for marketing or promotional purposes',
  'Text messaging originator opt-in data and consent will not be shared with any third parties',
] as const;

/** Exact 4 sample messages — word for word everywhere. */
export const SMS_SAMPLE_MESSAGES = [
  'GH Trial: Your account is active. Log in anytime to ask a legal question. Reply HELP for help, STOP to opt out. Msg & data rates may apply.',
  'GH Trial: Your verification code is 123456. It expires in 10 minutes. Reply STOP to opt out.',
  'GH Trial: Reminder — you set a reminder for your lease renewal date on Nov 30. View your checklist in your account. Reply STOP to opt out.',
  "GH Trial: New sign-in to your account. If this wasn't you, contact support@ghtrial.com. Reply STOP to opt out.",
] as const;
