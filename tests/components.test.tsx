import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import IntervenePage from "@/app/intervene/page";
import { EducationGrid } from "@/components/EducationGrid";
import { ScamAnalyzer } from "@/components/ScamAnalyzer";
import { SCAM_EDUCATION_CARDS } from "@/data/education";
import { runLocalScamDetection } from "@/lib/detection/engine";

describe("NILLU UI Components & Accessibility", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
  });

  it("renders ScamAnalyzer with required placeholder, accessible label, and local mode notice", () => {
    render(<ScamAnalyzer initialAiConfigured={false} />);

    const textarea = screen.getByLabelText(
      /paste the suspicious message or describe what the caller said/i
    );
    expect(textarea).toHaveAttribute(
      "placeholder",
      "Paste a suspicious message or describe what someone told you during a call..."
    );
    expect(
      screen.getByRole("button", { name: /analyze message/i })
    ).toBeInTheDocument();
    expect(
      screen.getByText(/local rule engine active/i)
    ).toBeInTheDocument();
  });

  it("shows accessible validation alert when submitting an empty message", () => {
    render(<ScamAnalyzer initialAiConfigured={false} />);

    fireEvent.click(screen.getByRole("button", { name: /analyze message/i }));

    const alert = screen.getByRole("alert");
    expect(alert).toHaveTextContent(/paste a suspicious message/i);
  });

  it("loads a sample scenario, submits to API, and renders live results", async () => {
    const sampleText =
      "Your bank account will be frozen in 10 minutes. Share your OTP to prevent suspension.";
    const mockResult = runLocalScamDetection(sampleText);

    const fetchSpy = vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(JSON.stringify({ result: mockResult }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      })
    );

    render(<ScamAnalyzer initialAiConfigured={false} />);

    const kycScenarioButton = screen.getByRole("button", {
      name: /fake kyc banking scam/i,
    });
    fireEvent.click(kycScenarioButton);

    await waitFor(() => {
      expect(screen.getByText("HIGH RISK")).toBeInTheDocument();
    });

    expect(fetchSpy).toHaveBeenCalledTimes(1);
    expect(
      screen.getByRole("region", {
        name: /warning: high likelihood of scam manipulation/i,
      })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("progressbar", { name: /scam risk score out of 100/i })
    ).toBeInTheDocument();
    expect(
      screen.getByText(/STOP\. Do not transfer money or share any code right now/i)
    ).toBeInTheDocument();

    // Clear button resets input and clears displayed analysis
    fireEvent.click(screen.getByRole("button", { name: /clear/i }));
    expect(
      screen.queryByText("HIGH RISK")
    ).not.toBeInTheDocument();
    expect(
      screen.getByLabelText(
        /paste the suspicious message or describe what the caller said/i
      )
    ).toHaveValue("");
  });

  it("toggles calming intervention checklist steps accessibly", () => {
    render(<IntervenePage />);

    const firstStepItem = screen.getByRole("checkbox", {
      name: /stop the conversation\./i,
    });
    expect(firstStepItem).toHaveAttribute("aria-checked", "false");

    fireEvent.click(firstStepItem);
    expect(firstStepItem).toHaveAttribute("aria-checked", "true");
  });

  it("renders Emergency Intervention Mode with all 3 steps, 1930 helpline link, and cybercrime.gov.in", () => {
    render(<IntervenePage />);

    expect(
      screen.getByText("STOP. YOU DO NOT NEED TO ACT RIGHT NOW.")
    ).toBeInTheDocument();
    expect(screen.getByText("STEP 1: PAUSE")).toBeInTheDocument();
    expect(screen.getByText("STEP 2: VERIFY")).toBeInTheDocument();
    expect(screen.getByText("STEP 3: PROTECT")).toBeInTheDocument();

    const phoneLink = screen.getByRole("link", { name: /1930/i });
    expect(phoneLink).toHaveAttribute("href", "tel:1930");

    const portalLink = screen.getByRole("link", {
      name: /cybercrime\.gov\.in/i,
    });
    expect(portalLink).toHaveAttribute("href", "https://cybercrime.gov.in");
  });

  it("renders and filters Scam Education cards cleanly", () => {
    render(<EducationGrid cards={SCAM_EDUCATION_CARDS} />);

    expect(screen.getByText("Digital Arrest Scams")).toBeInTheDocument();
    expect(screen.getByText("Fake Job & Task Scams")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /fear & fake authority/i }));
    expect(screen.getByText("Digital Arrest Scams")).toBeInTheDocument();
    expect(screen.queryByText("Fake Job & Task Scams")).not.toBeInTheDocument();
  });

  it("runs local detection directly in browser when NEXT_PUBLIC_STATIC_PAGES is true", async () => {
    vi.stubEnv("NEXT_PUBLIC_STATIC_PAGES", "true");
    const fetchSpy = vi.spyOn(globalThis, "fetch");

    render(<ScamAnalyzer initialAiConfigured={false} />);
    expect(
      screen.getByText(/Local Rule Engine Active \(Static Site\)/i)
    ).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole("button", { name: /digital arrest scam/i })
    );

    await waitFor(() => {
      expect(screen.getByText("HIGH RISK")).toBeInTheDocument();
    });
    expect(fetchSpy).not.toHaveBeenCalled();
    expect(
      screen.getByText(/Local Rule Engine \(Static GitHub Pages Mode\)/i)
    ).toBeInTheDocument();
  });
});
