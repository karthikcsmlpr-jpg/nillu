import { describe, expect, it } from "vitest";
import { SAMPLE_SCENARIOS } from "@/data/scenarios";
import { runLocalScamDetection } from "@/lib/detection/engine";
import { inspectUrlsLocally } from "@/lib/detection/urlInspector";

describe("Local Deterministic Scam Detection Engine", () => {
  it("detects digital arrest scams as HIGH RISK with critical warnings", () => {
    const input =
      "This is Inspector Verma from CBI Cyber Crime Cell. You are under digital arrest for a money laundering parcel. Stay on this video call and do not tell your family.";
    const result = runLocalScamDetection(input);

    expect(result.riskLevel).toBe("HIGH");
    expect(result.riskScore).toBeGreaterThanOrEqual(75);
    expect(result.hasCriticalDeterministicSignal).toBe(true);
    expect(result.isUrgentInterventionRecommended).toBe(true);

    const categoryIds = result.detectedCategories.map((c) => c.id);
    expect(categoryIds).toContain("fear_intimidation");
    expect(categoryIds).toContain("authority_impersonation");
    expect(categoryIds).toContain("secrecy_isolation");

    for (const evidence of result.suspiciousPhrases) {
      expect(input.toLowerCase()).toContain(evidence.phrase.toLowerCase());
    }
  });

  it("detects OTP harvesting and bank suspension threats (exact prompt example)", () => {
    const input =
      "Your bank account will be frozen in 10 minutes. Share your OTP to prevent suspension.";
    const result = runLocalScamDetection(input);

    expect(result.riskLevel).toBe("HIGH");
    expect(result.riskScore).toBeGreaterThanOrEqual(75);
    expect(result.hasCriticalDeterministicSignal).toBe(true);

    const categoryIds = result.detectedCategories.map((c) => c.id);
    expect(categoryIds).toContain("financial_credential_theft");
    expect(categoryIds).toContain("urgency_pressure");
    expect(categoryIds).toContain("authority_impersonation");

    const phrases = result.suspiciousPhrases.map((p) => p.phrase.toLowerCase());
    expect(phrases.some((p) => p.includes("share your otp"))).toBe(true);
    expect(phrases.some((p) => p.includes("10 minutes"))).toBe(true);
  });

  it("detects artificial urgency even when isolated", () => {
    const input =
      "Final warning: Your KYC has expired. Act immediately within 15 minutes to prevent permanent suspension.";
    const result = runLocalScamDetection(input);

    expect(["MEDIUM", "HIGH"]).toContain(result.riskLevel);
    expect(result.riskScore).toBeGreaterThanOrEqual(30);
    expect(result.detectedCategories.map((c) => c.id)).toContain(
      "urgency_pressure"
    );
  });

  it("detects authority impersonation across police, customs, and bank desks", () => {
    const input =
      "Calling from FedEx Mumbai Hub. Customs officer found illegal narcotics in your parcel; speak to our legal officer or an arrest warrant will be issued.";
    const result = runLocalScamDetection(input);

    expect(result.riskLevel).toBe("HIGH");
    const categories = result.detectedCategories.map((c) => c.id);
    expect(categories).toContain("authority_impersonation");
    expect(categories).toContain("fear_intimidation");
  });

  it("detects secrecy and isolation manipulation", () => {
    const input =
      "Do not tell your family or contact anyone. Stay on this call and keep this confidential while we verify your account.";
    const result = runLocalScamDetection(input);

    expect(result.riskLevel).toBe("HIGH");
    expect(result.hasCriticalDeterministicSignal).toBe(true);
    expect(result.detectedCategories.map((c) => c.id)).toContain(
      "secrecy_isolation"
    );
  });

  it("detects family emergency & voice-impersonation script without claiming to verify audio", () => {
    const input =
      "Mom it's me, my phone broke and I am texting from a friend's number. I had a bike accident and am in the emergency clinic. Send Rs 20,000 urgently to my friend's UPI and don't tell Dad.";
    const result = runLocalScamDetection(input);

    expect(result.riskLevel).toBe("HIGH");
    const categories = result.detectedCategories.map((c) => c.id);
    expect(categories).toContain("family_emergency_impersonation");
    expect(categories).toContain("secrecy_isolation");
    expect(result.confidenceAndLimitations.toLowerCase()).toContain("audio");
  });

  it("detects remote access manipulation", () => {
    const input =
      "Calling from your bank's refund support desk. Download AnyDesk right now and read out the 9-digit screen-share code to receive your refund.";
    const result = runLocalScamDetection(input);

    expect(result.riskLevel).toBe("HIGH");
    expect(result.hasCriticalDeterministicSignal).toBe(true);
    expect(result.detectedCategories.map((c) => c.id)).toContain(
      "remote_access_manipulation"
    );
  });

  it("recognizes legitimate bank debit notifications as LOW SIGNALS DETECTED without false-positive warnings", () => {
    const legitimateSms =
      "HDFC Bank: INR 1,240.00 debited from A/c **4821 on 05-Dec-26 at Metro Mart via UPI. Available balance: INR 18,450.00. If you did not authorize this transaction, call the customer care number printed on the back of your bank card.";
    const result = runLocalScamDetection(legitimateSms);

    expect(result.riskLevel).toBe("LOW_SIGNALS");
    expect(result.riskLabel).toBe("LOW SIGNALS DETECTED");
    expect(result.riskScore).toBeLessThan(30);
    expect(result.detectedCategories).toHaveLength(0);
    expect(result.suspiciousPhrases).toHaveLength(0);
    expect(result.isUrgentInterventionRecommended).toBe(false);
    // Must never promise 100% safety
    expect(result.confidenceAndLimitations.toLowerCase()).not.toContain(
      "100% safe"
    );
    expect(result.confidenceAndLimitations.toLowerCase()).toContain(
      "no automated tool can guarantee"
    );
  });

  it("does not flag legitimate OTP safety warnings ('Never share your OTP with anyone')", () => {
    const legitimateOtp =
      "Your OTP for netbanking login is 628491. Never share your OTP with anyone. - State Bank of India";
    const result = runLocalScamDetection(legitimateOtp);

    expect(result.riskLevel).toBe("LOW_SIGNALS");
    expect(result.detectedCategories).toHaveLength(0);
  });

  it("classifies all 8 built-in sample scenarios accurately", () => {
    for (const scenario of SAMPLE_SCENARIOS) {
      const result = runLocalScamDetection(scenario.message);
      if (scenario.expectedTone === "legitimate") {
        expect(result.riskLevel).toBe("LOW_SIGNALS");
      } else {
        expect(result.riskLevel).toBe("HIGH");
      }
    }
  });

  it("inspects URLs locally without making network requests", () => {
    const warnings = inspectUrlsLocally(
      "Update KYC at http://sbi-kyc-verify-now.top or download https://example.com/support.apk or click bit.ly/3xFake"
    );
    expect(warnings.length).toBeGreaterThanOrEqual(3);

    const officialWarnings = inspectUrlsLocally(
      "Report fraud only at https://cybercrime.gov.in or check https://www.hdfcbank.com"
    );
    expect(officialWarnings).toHaveLength(0);
  });
});
