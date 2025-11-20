import { NextRequest, NextResponse } from "next/server";
import {
  sendRegistrationConfirmation,
  sendVolunteerConfirmation,
  sendPartnerConfirmation,
} from "@/lib/email";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { type, data } = body;

    if (!type || !data) {
      return NextResponse.json(
        { error: "Missing type or data in request" },
        { status: 400 }
      );
    }

    let result;

    switch (type) {
      case "registration": {
        result = await sendRegistrationConfirmation(
          data.email,
          data.fullName,
          data
        );
        break;
      }

      case "volunteer": {
        result = await sendVolunteerConfirmation(
          data.email,
          data.fullName,
          data
        );
        break;
      }

      case "partner": {
        result = await sendPartnerConfirmation(
          data.contactEmail,
          data.organizationName,
          data
        );
        break;
      }

      default:
        return NextResponse.json(
          { error: "Invalid email type" },
          { status: 400 }
        );
    }

    if (!result.success) {
      return NextResponse.json(
        { error: result.error },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        message: `${type} confirmation email sent successfully`,
        clientMessageId: result.clientMessageId,
        adminMessageId: result.adminMessageId,
        success: true,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Email API error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}