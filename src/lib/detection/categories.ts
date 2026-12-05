import type { CategorySeverity, ManipulationCategory } from "@/types/scam";

export interface CategoryMetadata {
  id: ManipulationCategory;
  label: string;
  defaultSeverity: CategorySeverity;
  description: string;
  fraudsterGoal: string;
  recommendedActions: string[];
}

export const CATEGORY_METADATA: Record<ManipulationCategory, CategoryMetadata> = {
  authority_impersonation: {
    id: "authority_impersonation",
    label: "Authority Impersonation",
    defaultSeverity: "high",
    description:
      "The message claims to be from police, CBI, Customs, RBI, a courier hub, or a bank official to make you obey without questioning.",
    fraudsterGoal:
      "Make you believe you are speaking with an official authority so you comply out of fear or trust.",
    recommendedActions: [
      "End the call or stop replying to this sender immediately.",
      "Verify directly using the official number printed on the back of your bank card or on a .gov.in website.",
    ],
  },
  urgency_pressure: {
    id: "urgency_pressure",
    label: "Urgency and Pressure",
    defaultSeverity: "high",
    description:
      "Uses tight countdowns or threats of sudden account/SIM suspension so you act in panic before checking the truth.",
    fraudsterGoal:
      "Rush you into clicking a link, sharing a code, or paying before you have time to verify.",
    recommendedActions: [
      "Pause right now — real banks and government agencies give formal written notice and do not force instant 10-minute decisions over chat or phone.",
      "Check your account status only by opening your official banking app yourself.",
    ],
  },
  fear_intimidation: {
    id: "fear_intimidation",
    label: "Fear and Intimidation",
    defaultSeverity: "critical",
    description:
      "Threatens arrest warrants, 'digital arrest', criminal charges, or asset freezing to frighten you into paying.",
    fraudsterGoal:
      "Terrify you with fake criminal accusations so you pay money to make the threat go away.",
    recommendedActions: [
      "Know that 'digital arrest' is completely fake — police and courts never interrogate, arrest, or settle criminal cases on video calls or WhatsApp.",
      "Disconnect immediately and speak with a trusted family member or call 1930.",
    ],
  },
  secrecy_isolation: {
    id: "secrecy_isolation",
    label: "Secrecy and Isolation",
    defaultSeverity: "critical",
    description:
      "Pressures you to stay on the line, keep the matter confidential, or avoid telling family members or your bank.",
    fraudsterGoal:
      "Cut you off from family and trusted advisors who would quickly spot the scam.",
    recommendedActions: [
      "Break the isolation right away — hang up and talk to a family member, friend, or neighbor in person.",
      "Never obey anyone who asks you to hide a financial request or call from your loved ones.",
    ],
  },
  financial_credential_theft: {
    id: "financial_credential_theft",
    label: "Financial & Credential Theft",
    defaultSeverity: "critical",
    description:
      "Asks for an OTP, PIN, CVV, password, QR scan, or money transfer under the excuse of verification, bail, or refunds.",
    fraudsterGoal:
      "Steal your authentication codes or trick you into transferring money directly out of your account.",
    recommendedActions: [
      "Never share your OTP, UPI PIN, ATM PIN, CVV, or netbanking password with anyone.",
      "Never transfer money or scan a QR code to 'verify' an account, cancel a charge, or receive a refund.",
    ],
  },
  remote_access_manipulation: {
    id: "remote_access_manipulation",
    label: "Remote Access Manipulation",
    defaultSeverity: "critical",
    description:
      "Asks you to install screen-sharing or remote control software, download an .apk file, or read out a remote access code.",
    fraudsterGoal:
      "Take direct control of your phone or screen to read your OTPs and drain your bank accounts.",
    recommendedActions: [
      "Do not download AnyDesk, TeamViewer, QuickSupport, or any app or .apk file requested by a caller.",
      "If you already installed a remote-access app or shared a code, turn off mobile data/Wi-Fi immediately and contact your bank.",
    ],
  },
  family_emergency_impersonation: {
    id: "family_emergency_impersonation",
    label: "Family Emergency & Voice Impersonation",
    defaultSeverity: "high",
    description:
      "Claims a loved one is injured, arrested, or using a friend's new number and urgently needs money sent right away.",
    fraudsterGoal:
      "Exploit your love and worry for family so you transfer money without calling their real number first.",
    recommendedActions: [
      "Call your family member directly on their previously saved phone number before sending a single rupee.",
      "Ask a private question only your real relative would know if someone calls from an unknown number.",
    ],
  },
  deceptive_offers_and_links: {
    id: "deceptive_offers_and_links",
    label: "Deceptive Offers & Suspicious Links",
    defaultSeverity: "medium",
    description:
      "Uses guaranteed-profit investment promises, upfront job registration fees, or lookalike/untrusted links.",
    fraudsterGoal:
      "Lure you into paying upfront fees or entering sensitive details on a fake website.",
    recommendedActions: [
      "Do not click unverified links or pay registration/processing fees for jobs or 'guaranteed' investments.",
      "Remember that legitimate employers and SEBI-regulated investments never promise guaranteed high returns or charge fees to unlock pay.",
    ],
  },
};
