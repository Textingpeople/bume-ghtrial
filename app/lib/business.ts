// Centralized business identity constants.
// Use these EVERYWHERE business name/address/phone/email/website are displayed
// so the site stays consistent across pages.
//
// TODO (legal/compliance): Replace phoneDisplay/phoneE164 with the real,
// verified support phone number before launch. The legalName below must
// match the exact entity name registered in the SMS/TCR brand registration.

export const BUSINESS = {
  /** Exact legal entity name — TODO: confirm against TCR brand registration. */
  legalName: 'GH Trial LLC',
  /** Public-facing / marketing name. */
  displayName: 'GH Trial',
  address: {
    line1: '838 Walker Rd Ste 21-2',
    line2: 'Dover, DE 19904-2751',
  },
  /** TODO: placeholder — replace with real, verified support number. */
  phoneDisplay: '(302) 555-0100',
  /** TODO: placeholder — replace with real E.164 support number. */
  phoneE164: '+13025550100',
  email: 'support@ghtrial.com',
  website: 'ghtrial.com',
} as const;
