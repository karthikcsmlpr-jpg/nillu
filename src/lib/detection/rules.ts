import type { CategorySeverity, ManipulationCategory } from "@/types/scam";

export interface DetectionRule {
  id: string;
  category: ManipulationCategory;
  severity: CategorySeverity;
  weight: number;
  isCriticalSignal?: boolean;
  pattern: RegExp;
  reason: string;
  /** Optional guard tested on a small window around the match; if matched, rule is suppressed. */
  ignoreIfContextMatches?: RegExp;
}

export const DETECTION_RULES: DetectionRule[] = [
  // A. Authority Impersonation
  {
    id: "auth-police-cbi-agency",
    category: "authority_impersonation",
    severity: "critical",
    weight: 30,
    isCriticalSignal: true,
    pattern:
      /\b(?:inspector|officer|sub-?inspector|commissioner|superintendent|dsp|acp)\b[^.!?\n]{0,45}\b(?:cbi|police|cyber\s*crime|ncb|narcotics|enforcement\s*directorate|ed|crime\s*branch|customs|rbi|trai)\b|\b(?:cbi|ncb|narcotics\s*control\s*bureau|enforcement\s*directorate|cyber\s*crime\s*(?:cell|department|police|unit)|customs\s*(?:officer|department|hub|authority)|income\s*tax\s*(?:officer|department)|trai|rbi\s*(?:official|officer|compliance)|supreme\s*court|magistrate)\b/gi,
    reason:
      "Claims to represent law enforcement, a government regulator, or a court—a tactic scammers use to intimidate victims into obeying quickly.",
  },
  {
    id: "auth-courier-hub",
    category: "authority_impersonation",
    severity: "high",
    weight: 26,
    pattern:
      /\b(?:calling\s+from|from)\s+(?:fedex|dhl|bluedart|blue\s*dart|india\s*post|dtdc|aramex)\b|\b(?:fedex|dhl|bluedart|india\s*post|courier)\s+(?:mumbai|delhi|bangalore|hub|customs|legal|security|compliance)\b|\blegal\s+officer\b/gi,
    reason:
      "Impersonates a courier hub or legal officer; real delivery companies do not connect callers to police or demand money over automated calls.",
  },
  {
    id: "auth-bank-support-desk",
    category: "authority_impersonation",
    severity: "high",
    weight: 25,
    pattern:
      /\bcalling\s+from\s+(?:your\s+)?bank(?:'s)?\s+(?:fraud|refund|kyc|security|verification|support)\s+(?:desk|team|department|cell)\b|\bbank(?:'s)?\s+(?:refund|kyc|fraud)\s+(?:support\s+)?(?:desk|officer|manager)\b/gi,
    reason:
      "Claims to be a special bank support or refund desk; scammers invent urgent bank departments to gain trust.",
  },
  {
    id: "auth-bank-freeze-claim",
    category: "authority_impersonation",
    severity: "high",
    weight: 24,
    pattern:
      /\byour\s+(?:bank\s+account|account|debit\s+card|credit\s+card|kyc|sim(?:\s+card)?)\s+(?:will\s+be|has\s+been)\s+(?:frozen|suspended|blocked|deactivated|closed)\b/gi,
    reason:
      "Poses as your bank or telecom provider threatening sudden suspension to make you comply without checking your official app.",
  },

  // B. Urgency and Pressure
  {
    id: "urgency-countdown",
    category: "urgency_pressure",
    severity: "high",
    weight: 24,
    pattern:
      /\b(?:within|in)\s+\d+\s+(?:minutes?|mins?|hours?|hrs?)\b|\bcloses?\s+(?:entry\s+)?in\s+\d+\s+(?:minutes?|mins?|hours?|hrs?)\b|\bonly\s+\d+\s+slots?\s+left(?:\s+today)?\b/gi,
    reason:
      "Creates an artificial countdown so you feel forced to act before verifying with your bank or family.",
  },
  {
    id: "urgency-suspension-prevention",
    category: "urgency_pressure",
    severity: "high",
    weight: 24,
    pattern:
      /\b(?:prevent|avoid)\s+(?:permanent\s+)?(?:account\s+)?(?:suspension|freezing|blocking|deactivation|arrest)\b|\bkyc\s+(?:has\s+)?expired\b|\b(?:last|final)\s+(?:warning|notice)\b/gi,
    reason:
      "Threatens imminent penalties or expired KYC to push you into immediate action.",
  },
  {
    id: "urgency-immediate-action",
    category: "urgency_pressure",
    severity: "medium",
    weight: 18,
    pattern:
      /\b(?:act|transfer|pay|send|share|verify|click|download|respond)\s+(?:immediately|right\s+now|urgently|today\s+itself)\b|\burgent(?:ly)?\s*[:!-]/gi,
    reason:
      "Pressures you to act immediately without giving you time to pause and verify independently.",
  },

  // C. Fear and Intimidation
  {
    id: "fear-digital-arrest",
    category: "fear_intimidation",
    severity: "critical",
    weight: 42,
    isCriticalSignal: true,
    pattern:
      /\bdigital\s+arrest\b|\bvirtual\s+custody\b|\bunder\s+(?:digital\s+|house\s+|police\s+)?arrest\b|\bkeep\s+(?:your\s+)?camera\s+on\b/gi,
    reason:
      "Uses the fake 'digital arrest' tactic—police and courts in India never arrest, detain, or interrogate citizens over video calls.",
  },
  {
    id: "fear-warrant-criminal-case",
    category: "fear_intimidation",
    severity: "critical",
    weight: 32,
    isCriticalSignal: true,
    pattern:
      /\b(?:non-?bailable\s+)?arrest\s+warrant\b|\bmoney\s+laundering\b|\billegal\s+(?:narcotics|drugs|passports?|parcel)\b|\bseize\s+(?:your\s+)?(?:property|assets|accounts?)\b|\bfreeze\s+(?:all\s+)?(?:your\s+)?(?:bank\s+)?accounts?\b|\baadhaar\s+(?:is\s+)?linked\s+to\b/gi,
    reason:
      "Uses frightening criminal accusations (drugs, money laundering, arrest warrants, or asset seizure) to induce panic.",
  },
  {
    id: "fear-legal-action",
    category: "fear_intimidation",
    severity: "high",
    weight: 22,
    pattern:
      /\b(?:legal\s+action|criminal\s+(?:case|investigation|charges)|police\s+will\s+(?:arrive|arrest)|case\s+(?:has\s+been\s+)?registered|warrant\s+will\s+be\s+issued)\b/gi,
    reason:
      "Threatens legal prosecution or arrest to pressure you into cooperating out of fear.",
  },

  // D. Secrecy and Isolation
  {
    id: "secrecy-no-telling",
    category: "secrecy_isolation",
    severity: "critical",
    weight: 34,
    isCriticalSignal: true,
    pattern:
      /\b(?:do\s+not|don't|never)\s+(?:tell|inform|contact|discuss(?:\s+this)?\s+with|speak\s+to|share\s+(?:this|it)\s+with)\s+(?:your\s+)?(?:family|anyone|anybody|dad|mom|mother|father|spouse|friends|bank|police)\b|\b(?:keep\s+(?:this|it)\s+(?:a\s+)?(?:secret|confidential|private)|do\s+not\s+discuss\s+(?:the|this)\s+investigation)\b/gi,
    reason:
      "Instructs you to hide the conversation from family or trusted advisors so nobody can warn you that it is a scam.",
  },
  {
    id: "secrecy-stay-on-call",
    category: "secrecy_isolation",
    severity: "critical",
    weight: 30,
    isCriticalSignal: true,
    pattern:
      /\b(?:stay\s+on\s+(?:this|the)\s+(?:video\s+)?(?:call|line)|do\s+not\s+(?:disconnect|hang\s+up|cut\s+the\s+call)|don't\s+call\s+my\s+old\s+number)\b/gi,
    reason:
      "Tries to keep you isolated on a call or prevent you from calling a real saved number to verify.",
  },

  // E. Financial and Credential Theft
  {
    id: "fin-otp-pin-password",
    category: "financial_credential_theft",
    severity: "critical",
    weight: 42,
    isCriticalSignal: true,
    pattern:
      /\b(?:share|send|read(?:\s+out)?|tell(?:\s+me)?|provide|enter|submit|confirm|verify)\s+(?:me\s+)?(?:your\s+|the\s+)?(?:\d{4,6}[- ]digit\s+)?(?:otp|one[- ]time\s+password|upi\s+pin|m-?pin|atm\s+pin|cvv|netbanking\s+password|bank\s+password|passcode)\b|\botp\s+(?:immediately|to\s+prevent|to\s+cancel|to\s+verify|for\s+refund)\b/gi,
    ignoreIfContextMatches:
      /\b(?:never|do\s+not|don't)\s+share\s+(?:your\s+|the\s+)?(?:otp|pin|cvv|password)\b/i,
    reason:
      "Attempts to harvest an OTP, PIN, or banking password. Anyone with your OTP or PIN can authorize money transfers out of your account.",
  },
  {
    id: "fin-verification-transfer",
    category: "financial_credential_theft",
    severity: "critical",
    weight: 38,
    isCriticalSignal: true,
    pattern:
      /\b(?:transfer|send|pay)\b[^.!?\n]{0,60}\b(?:verification\s+account|government\s+(?:verification\s+)?account|safe\s+account|avoid\s+(?:police\s+)?arrest|friend(?:'s)?\s+upi|security\s+deposit|bail)\b/gi,
    reason:
      "Asks you to transfer money for 'verification', 'bail', or to a 'safe government account'—legitimate authorities never ask for money transfers to clear your name.",
  },
  {
    id: "fin-qr-scam",
    category: "financial_credential_theft",
    severity: "critical",
    weight: 36,
    isCriticalSignal: true,
    pattern:
      /\bscan\s+(?:this|the)\s+qr\s+code\b[^.!?\n]{0,45}\b(?:receive|refund|claim|cashback|get\s+money|verify)\b/gi,
    reason:
      "Claims you must scan a QR code or enter a PIN to receive money or a refund; scanning a payment QR code actually sends money out of your account.",
  },
  {
    id: "fin-urgent-upi-request",
    category: "financial_credential_theft",
    severity: "high",
    weight: 26,
    pattern:
      /\b(?:send|transfer|pay)\s+(?:minimum\s+)?(?:rs\.?|inr|₹|\$)\s*[\d,]+(?:\.\d{1,2})?\b[^.!?\n]{0,50}\b(?:urgently|right\s+now|immediately|today|via\s+upi)\b|\b(?:pay|transfer|send)\b[^.!?\n]{0,45}\b(?:registration|processing|verification|activation)\s+fee\b[^.!?\n]{0,45}\b(?:right\s+now|immediately|today|via\s+upi|rs\.?|inr|₹|\$)?/gi,
    reason:
      "Demands an immediate money transfer or upfront fee under time pressure.",
  },

  // F. Remote Access Manipulation
  {
    id: "remote-app-install",
    category: "remote_access_manipulation",
    severity: "critical",
    weight: 44,
    isCriticalSignal: true,
    pattern:
      /\b(?:anydesk|teamviewer|quicksupport|rustdesk|ultraviewer|airdroid)\b|\b(?:download|install|open)\b[^.!?\n]{0,40}\b(?:screen[- ]?shar(?:e|ing)\s+app|remote\s+(?:access|support|desktop)\s+app|\.apk)\b/gi,
    reason:
      "Asks you to install a remote-control or screen-sharing app, which lets scammers see your screen, capture OTPs, and operate your banking apps.",
  },
  {
    id: "remote-code-ussd",
    category: "remote_access_manipulation",
    severity: "critical",
    weight: 38,
    isCriticalSignal: true,
    pattern:
      /\b(?:9[- ]digit\s+(?:screen[- ]?share\s+)?code|read\s+out\s+the\s+code|share\s+your\s+screen|allow\s+remote\s+(?:access|control))\b|\*(?:401|21)\*/gi,
    reason:
      "Requests screen-sharing access, a remote pairing code, or call-forwarding dialing codes that hand control of your phone or calls to a stranger.",
  },

  // G. Family Emergency and Voice Impersonation
  {
    id: "family-new-number-emergency",
    category: "family_emergency_impersonation",
    severity: "critical",
    weight: 32,
    isCriticalSignal: true,
    pattern:
      /\b(?:mom|dad|mama|papa|mother|father|son|daughter)\s+(?:it'?s|this\s+is)\s+me\b|\b(?:broke|lost|damaged)\s+my\s+phone\b|\btexting\s+from\s+(?:a\s+)?friend(?:'s)?\s+number\b|\bemergency\s+(?:clinic|hospital|ward)\b|\bhad\s+(?:a\s+)?(?:bike|car|road)\s+accident\b/gi,
    reason:
      "Uses a classic family-emergency script—claiming a broken phone or sudden accident—to bypass verification and trigger emotional panic.",
  },
  {
    id: "family-relative-bail-money",
    category: "family_emergency_impersonation",
    severity: "high",
    weight: 28,
    pattern:
      /\byour\s+(?:son|daughter|husband|wife|brother|sister|grandson|granddaughter|relative)\b[^.!?\n]{0,50}\b(?:arrested|injured|hospital|accident|detained|bail)\b/gi,
    reason:
      "Claims a relative has been arrested or injured to pressure you into paying before calling your family member directly.",
  },

  // H. Deceptive Offers & Job / Investment Lures
  {
    id: "offer-upfront-job-fee",
    category: "deceptive_offers_and_links",
    severity: "high",
    weight: 28,
    pattern:
      /\b(?:pay\s+(?:a\s+)?)?(?:refundable\s+)?(?:registration|training|kit|activation|processing|id\s+card)\s+fee\b|\bdata[- ]?entry\s+(?:remote\s+)?job\s+paying\b|\bearn\s+(?:rs\.?|inr|₹|\$)\s*[\d,]+\s*(?:per\s+day|daily)\b/gi,
    reason:
      "Promises unusually high daily remote income while demanding an upfront 'registration' or 'refundable' fee—real employers never charge candidates to work.",
  },
  {
    id: "offer-guaranteed-returns",
    category: "deceptive_offers_and_links",
    severity: "high",
    weight: 28,
    pattern:
      /\bguaranteed\s+\d+%\s+(?:weekly|monthly|daily|annual)?\s*(?:returns?|profit|interest)\b|\b(?:guaranteed\s+returns?|zero\s+risk|risk[- ]?free\s+(?:returns?|profit|investment)|double\s+your\s+money)\b/gi,
    reason:
      "Promises guaranteed high returns with zero risk—a hallmark of fraudulent investment and trading groups.",
  },
];
