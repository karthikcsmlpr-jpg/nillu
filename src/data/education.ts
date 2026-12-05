import type { EducationCardData } from "@/types/scam";

export const SCAM_EDUCATION_CARDS: EducationCardData[] = [
  {
    id: "edu-digital-arrest",
    title: "Digital Arrest Scams",
    category: "fear_intimidation",
    badgeText: "Fear & Fake Law",
    whatScammerSays:
      "\"You are under digital arrest by CBI or Cyber Police. Stay on this video call and do not tell anyone, or police will arrest you.\"",
    whyPeopleFallForIt:
      "Seeing someone in a police uniform or hearing terms like 'money laundering' and 'arrest warrant' triggers panic and freezes logical thinking.",
    whatToDoInstead:
      "Hang up immediately. Indian police, CBI, and courts NEVER conduct arrests or investigations over WhatsApp or Skype video calls, and never demand money to clear a case.",
  },
  {
    id: "edu-authority-impersonation",
    title: "Authority Impersonation",
    category: "authority_impersonation",
    badgeText: "Fake Officials",
    whatScammerSays:
      "\"I am calling from RBI / TRAI / Income Tax / your bank's fraud department. Cooperate right now or face legal action.\"",
    whyPeopleFallForIt:
      "People are taught to respect law enforcement and bank staff, and scammers use fake badges, spoofed caller IDs, and formal legal words.",
    whatToDoInstead:
      "End the call. Look up the official helpline number on your bank card, passbook, or official government website (.gov.in) and call them yourself.",
  },
  {
    id: "edu-otp-theft",
    title: "OTP & PIN Theft",
    category: "financial_credential_theft",
    badgeText: "Credential Theft",
    whatScammerSays:
      "\"Read me the 6-digit OTP to cancel a wrong deduction, claim a refund, or verify your identity.\"",
    whyPeopleFallForIt:
      "Scammers frame the OTP as a harmless 'cancellation' or 'refund verification' code rather than what it really is: permission to take your money.",
    whatToDoInstead:
      "Never share an OTP, UPI PIN, ATM PIN, CVV, or password with anyone — not even someone claiming to be your bank manager or customer care.",
  },
  {
    id: "edu-fake-kyc",
    title: "Fake KYC Messages",
    category: "urgency_pressure",
    badgeText: "Fake Deadlines",
    whatScammerSays:
      "\"Your bank KYC or SIM card will be blocked in 10 minutes! Click this link or call this number immediately.\"",
    whyPeopleFallForIt:
      "Nobody wants their bank account or mobile number cut off suddenly, so a 10-minute countdown pushes people to click before checking.",
    whatToDoInstead:
      "Ignore links in SMS or WhatsApp. Open your bank's official app directly from your phone or visit your nearest branch to check your KYC status.",
  },
  {
    id: "edu-courier-scams",
    title: "Courier & Customs Scams",
    category: "authority_impersonation",
    badgeText: "Fake Parcels",
    whatScammerSays:
      "\"A FedEx/DHL parcel sent in your name contains illegal items and has been stopped by Customs. Press 1 to speak to Cyber Crime.\"",
    whyPeopleFallForIt:
      "The scammer often reads your real name or phone number from leaked marketing lists, making the fake parcel claim feel frighteningly personal.",
    whatToDoInstead:
      "Disconnect the call. Real courier companies and customs do not resolve legal cases over automated calls or demand UPI transfers to clear your name.",
  },
  {
    id: "edu-ai-voice",
    title: "AI Voice & Family Emergency Scams",
    category: "family_emergency_impersonation",
    badgeText: "Emotional Trap",
    whatScammerSays:
      "\"Mom/Dad, I had an accident and lost my phone! Don't tell anyone — send money to this friend's UPI right now!\"",
    whyPeopleFallForIt:
      "Short AI-cloned voice clips or urgent messages from an 'unknown number' trigger immediate parental love and fear, overriding verification.",
    whatToDoInstead:
      "Pause and call your family member directly on their regular saved phone number, or ask a personal question only the real person would know.",
  },
  {
    id: "edu-job-scams",
    title: "Fake Job & Task Scams",
    category: "deceptive_offers_and_links",
    badgeText: "Upfront Fees",
    whatScammerSays:
      "\"Earn Rs 4,500 daily from home reviewing products! Pay a small refundable registration fee first to activate your account.\"",
    whyPeopleFallForIt:
      "Job seekers and students want financial independence, and scammers sometimes pay a tiny Rs 150 bonus first to build false trust before stealing larger sums.",
    whatToDoInstead:
      "Legitimate employers never ask you to pay a registration fee, training fee, or security deposit to get a job or unlock your salary.",
  },
  {
    id: "edu-urgency-secrecy",
    title: "Urgency & Secrecy Manipulation",
    category: "secrecy_isolation",
    badgeText: "Isolation Tactic",
    whatScammerSays:
      "\"Stay on this call, do not disconnect, and do not speak to your children, spouse, or bank branch — this is confidential.\"",
    whyPeopleFallForIt:
      "Scammers know that the moment you talk to a trusted family member or bank teller, the spell breaks and the scam is exposed.",
    whatToDoInstead:
      "Secrecy is the biggest warning sign of a scam. Whenever anyone tells you not to tell your family or to stay on the line while paying, hang up immediately and talk to someone you trust.",
  },
];
