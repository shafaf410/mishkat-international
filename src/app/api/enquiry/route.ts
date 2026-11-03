import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const data = await request.json();

    const {
      agencyName,
      contactPerson,
      email,
      phone,
      country,
      pilgrimsCount,
      destination,
      travelDates,
      requiredServices,
      additionalRequirements,
    } = data;

    // Server-side validation
    if (!agencyName || !contactPerson || !email || !phone || !country) {
      return NextResponse.json(
        {
          success: false,
          error: "Please complete all mandatory company and contact fields.",
        },
        { status: 400 }
      );
    }

    // Email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        {
          success: false,
          error: "Please provide a valid corporate email address.",
        },
        { status: 400 }
      );
    }

    // Format reference ID
    const referenceId = `MSK-${Date.now().toString().slice(-6)}`;

    // Log the valid B2B enquiry (In production, forward to sahanoon@mishkatint.com / CRM)
    console.log("=== NEW B2B PARTNERSHIP ENQUIRY RECEIVED ===");
    console.log("Reference ID:", referenceId);
    console.log("Agency Name:", agencyName);
    console.log("Contact Person:", contactPerson);
    console.log("Email:", email);
    console.log("Phone / WhatsApp:", phone);
    console.log("Country of Origin:", country);
    console.log("Estimated Pilgrims:", pilgrimsCount);
    console.log("Target Destination:", destination);
    console.log("Travel Dates / Season:", travelDates);
    console.log("Services Requested:", requiredServices);
    console.log("Additional Notes:", additionalRequirements);
    console.log("===========================================");

    return NextResponse.json({
      success: true,
      referenceId,
      message:
        "Thank you. Your agency partnership enquiry has been received by Mishkat International Head Office in Makkah. An assigned B2B Key Account Manager will contact you within 24 hours.",
    });
  } catch (error) {
    console.error("Enquiry processing error:", error);
    return NextResponse.json(
      {
        success: false,
        error: "A server error occurred while processing your enquiry. Please reach us directly at sahanoon@mishkatint.com.",
      },
      { status: 500 }
    );
  }
}

