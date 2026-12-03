import { NextResponse } from "next/server";
import { getBackendOrigin } from "@/utils/serverBackend";
import { isValidEmail, isValidName } from "@/utils/inputValidators";

export async function POST(req: Request) {
  try {
    const payload = await req.json();
    const { firstName, lastName, name, email } = payload || {};

    if (
      (firstName !== undefined && !isValidName(firstName)) ||
      (lastName !== undefined && !isValidName(lastName)) ||
      (name !== undefined && !isValidName(name)) ||
      !isValidEmail(email)
    ) {
      return NextResponse.json(
        { error: "Invalid characters in name or email" },
        { status: 400 }
      );
    }

    const sanitizedPayload = {
      ...payload,
      ...(typeof firstName === "string" ? { firstName: firstName.trim() } : {}),
      ...(typeof lastName === "string" ? { lastName: lastName.trim() } : {}),
      ...(typeof name === "string" ? { name: name.trim() } : {}),
      email: String(email).trim(),
    };

    const backendUrl = getBackendOrigin();

    const response = await fetch(`${backendUrl}/api/contact-support/add`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(sanitizedPayload),
    });

    if (!response.ok) {
      const errorData = await response.text();
      return NextResponse.json(
        { error: "Failed to submit to backend API", details: errorData },
        { status: response.status }
      );
    }

    const data = await response.json();
    return NextResponse.json(data, { status: 201 });
  } catch (error: any) {
    console.error("Backend proxy error:", error);
    return NextResponse.json(
      { error: "Internal Server Error", message: error.message },
      { status: 500 }
    );
  }
}
