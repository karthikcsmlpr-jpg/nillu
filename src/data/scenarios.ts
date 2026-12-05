import type { ScenarioSample } from "@/types/scam";

export const SAMPLE_SCENARIOS: ScenarioSample[] = [
  {
    id: "digital-arrest",
    title: "Digital Arrest Scam",
    channel: "Phone / Video Call",
    categoryTag: "Authority + Fear + Secrecy",
    expectedTone: "scam",
    shortDescription:
      "Fake CBI officer threatens arrest over a parcel and demands secrecy and money.",
    message:
      "This is Inspector Rajesh Verma from the CBI Cyber Crime Cell. Your Aadhaar is linked to a money laundering parcel seized at Mumbai airport. You are now under digital arrest. Stay on this video call, do not disconnect, and do not tell your family or anyone about this investigation. Transfer Rs 85,000 immediately to the government verification account to avoid police arrest within 1 hour.",
  },
  {
    id: "fake-kyc-banking",
    title: "Fake KYC Banking Scam",
    channel: "SMS / WhatsApp",
    categoryTag: "Urgency + OTP Theft",
    expectedTone: "scam",
    shortDescription:
      "Threatens bank account suspension in 10 minutes and demands an OTP.",
    message:
      "URGENT: Your bank account will be frozen in 10 minutes because your KYC has expired. Share your OTP immediately or click http://sbi-kyc-verify-now.top to update your PAN and prevent permanent account suspension.",
  },
  {
    id: "courier-scam",
    title: "Courier Scam",
    channel: "Automated / Live Call",
    categoryTag: "Courier Impersonation + Fear",
    expectedTone: "scam",
    shortDescription:
      "Fake delivery agent claims illegal goods were found and threatens legal action.",
    message:
      "Hello, calling from FedEx Mumbai Hub. A parcel booked with your phone number containing illegal narcotics and fake passports has been seized by Customs. Press 1 to speak to our legal officer immediately or a non-bailable arrest warrant will be issued against you today.",
  },
  {
    id: "family-emergency",
    title: "Family Emergency Scam",
    channel: "WhatsApp / Call",
    categoryTag: "Family & Voice Impersonation",
    expectedTone: "scam",
    shortDescription:
      "Caller claiming to be a child urgently asks for money from a new number.",
    message:
      "Mom it's me, my phone fell and broke so I am texting from a friend's number. I just had a bike accident and I am at the emergency clinic. Please don't call my old number and don't tell Dad yet, he will panic. Send Rs 28,000 urgently to my friend's UPI right now so the doctor starts treatment.",
  },
  {
    id: "fake-job",
    title: "Fake Job Scam",
    channel: "WhatsApp / Telegram",
    categoryTag: "Upfront Fee + Pressure",
    expectedTone: "scam",
    shortDescription:
      "Recruiter offers easy work-from-home pay but demands an upfront registration fee.",
    message:
      "Congratulations! You are shortlisted for an Amazon data-entry remote job paying Rs 4,500 per day. Only 2 slots left today. Pay a refundable registration fee of Rs 1,999 right now via UPI to receive your employee ID and start earning immediately.",
  },
  {
    id: "investment-scam",
    title: "Investment Scam",
    channel: "WhatsApp Group / DM",
    categoryTag: "Guaranteed Returns + Urgency",
    expectedTone: "scam",
    shortDescription:
      "Promises guaranteed high returns and pushes immediate transfer before a deadline.",
    message:
      "VIP Institutional Trading Desk: Guaranteed 35% weekly returns with zero risk! Our SEBI-registered mentor group closes entry in 20 minutes. Transfer minimum Rs 25,000 today to double your money by Friday. Do not miss this private opportunity.",
  },
  {
    id: "remote-access",
    title: "Remote Access Scam",
    channel: "Phone Call",
    categoryTag: "Screen Sharing + Bank Theft",
    expectedTone: "scam",
    shortDescription:
      "Caller pretends to fix a refund issue and asks to install a remote access app.",
    message:
      "Ma'am, I am calling from your bank's refund support desk. To credit your pending Rs 5,000 cashback, please download AnyDesk from the Play Store right now and read out the 9-digit screen-share code so I can complete the verification on your phone.",
  },
  {
    id: "legitimate-bank-alert",
    title: "Legitimate Bank Alert",
    channel: "Official SMS Alert",
    categoryTag: "Informational Only (No Request)",
    expectedTone: "legitimate",
    shortDescription:
      "A standard transaction alert that does not ask for OTPs, links, or urgent transfers.",
    message:
      "HDFC Bank: INR 1,240.00 debited from A/c **4821 on 05-Dec-26 at Metro Mart via UPI. Available balance: INR 18,450.00. If you did not authorize this transaction, call the customer care number printed on the back of your bank card.",
  },
];
