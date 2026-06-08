import { NextResponse } from "next/server";
import { sendRepairRequestEmail } from "@/lib/email";
import { hasFormErrors, validateRepairRequestForm } from "@/lib/form-validation";
import type { RepairRequestFormData } from "@/types";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();

    const data: RepairRequestFormData = {
      name: String(formData.get("name") ?? ""),
      phone: String(formData.get("phone") ?? ""),
      email: String(formData.get("email") ?? ""),
      repairDescription: String(formData.get("repairDescription") ?? ""),
    };

    const imageEntry = formData.get("image");
    const image =
      imageEntry instanceof File && imageEntry.size > 0 ? imageEntry : null;

    const errors = validateRepairRequestForm(data, image);
    if (hasFormErrors(errors)) {
      return NextResponse.json({ success: false, errors }, { status: 400 });
    }

    if (!image) {
      return NextResponse.json(
        {
          success: false,
          errors: { image: "Please upload a photo of your damaged eyewear." },
        },
        { status: 400 }
      );
    }

    // await sendRepairRequestEmail({
    //   name: data.name.trim(),
    //   phone: data.phone.trim(),
    //   email: data.email.trim(),
    //   repairDescription: data.repairDescription.trim(),
    //   image,
    // });

    return NextResponse.json({
      success: true,
      message: "Your repair request has been received.",
    });
  } catch (error) {
    console.error("[repair-request] Failed to process submission:", error);

    const isConfigError =
      error instanceof Error &&
      error.message.startsWith("Missing required environment variable");

    if (isConfigError) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Email service is not configured. Please contact us by phone.",
        },
        { status: 503 }
      );
    }

    return NextResponse.json(
      {
        success: false,
        message: "Unable to submit your request right now. Please try again.",
      },
      { status: 500 }
    );
  }
}
