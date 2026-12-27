import { NextResponse } from "next/server";

interface ContactPayload {
  name?: string;
  email?: string;
  businessName?: string;
  service?: string;
  budget?: string;
  description?: string;
  companyWebsite?: string; // honeypot
  renderedAt?: number;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  // Honeypot spam check
  if (body.companyWebsite && body.companyWebsite.trim().length > 0) {
    return NextResponse.json(
      { ok: false, message: "Unable to process request." },
      { status: 400 }
    );
  }

  // Basic human-timing check (at least 1.5s since form render)
  if (
    typeof body.renderedAt === "number" &&
    Date.now() - body.renderedAt < 1500
  ) {
    return NextResponse.json(
      { ok: false, message: "Please take a moment before submitting." },
      { status: 400 }
    );
  }

  const name = body.name?.trim() ?? "";
  const email = body.email?.trim() ?? "";
  const businessName = body.businessName?.trim() ?? "";
  const service = body.service?.trim() ?? "";
  const budget = body.budget?.trim() ?? "";
  const description = body.description?.trim() ?? "";

  if (name.length < 2) {
    return NextResponse.json(
      { ok: false, message: "Please enter your full name." },
      { status: 400 }
    );
  }

  if (!EMAIL_REGEX.test(email)) {
    return NextResponse.json(
      { ok: false, message: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  if (!service) {
    return NextResponse.json(
      { ok: false, message: "Please select the service you need." },
      { status: 400 }
    );
  }

  if (description.length < 15) {
    return NextResponse.json(
      {
        ok: false,
        message:
          "Please share a brief description of your project (at least 15 characters).",
      },
      { status: 400 }
    );
  }

  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  const contactToEmail = process.env.CONTACT_TO_EMAIL?.trim();
  const contactFromEmail =
    process.env.CONTACT_FROM_EMAIL?.trim() || "onboarding@resend.dev";
  const web3FormsKey = process.env.WEB3FORMS_ACCESS_KEY?.trim();

  // Provider 1: Resend
  if (resendApiKey && contactToEmail) {
    const emailBody = [
      `New project enquiry for OMD Webstudio`,
      ``,
      `Name: ${name}`,
      `Email: ${email}`,
      `Business Name: ${businessName || "Not provided"}`,
      `Service Required: ${service}`,
      `Approximate Budget: ${budget || "Not specified"}`,
      ``,
      `Project Description:`,
      description,
    ].join("\n");

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: contactFromEmail,
        to: [contactToEmail],
        reply_to: email,
        subject: `OMD Webstudio Enquiry: ${service} — ${name}`,
        text: emailBody,
      }),
    });

    if (!res.ok) {
      return NextResponse.json(
        {
          ok: false,
          message:
            "The email delivery service returned an error. Please try again later.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      message:
        "Thank you. Your project enquiry has been sent to OMD Webstudio.",
    });
  }

  // Provider 2: Web3Forms
  if (web3FormsKey) {
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: web3FormsKey,
        subject: `OMD Webstudio Enquiry: ${service} — ${name}`,
        name,
        email,
        business_name: businessName || "Not provided",
        service,
        budget: budget || "Not specified",
        message: description,
      }),
    });

    if (!res.ok) {
      return NextResponse.json(
        {
          ok: false,
          message:
            "The form submission provider returned an error. Please try again later.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      message:
        "Thank you. Your project enquiry has been sent to OMD Webstudio.",
    });
  }

  // Honest fallback: never pretend submission succeeded if no provider is configured
  return NextResponse.json(
    {
      ok: false,
      configured: false,
      message:
        "Enquiry delivery is not yet connected to a live email provider in this environment. Configure RESEND_API_KEY + CONTACT_TO_EMAIL (or WEB3FORMS_ACCESS_KEY) to enable live submissions.",
    },
    { status: 503 }
  );
}
