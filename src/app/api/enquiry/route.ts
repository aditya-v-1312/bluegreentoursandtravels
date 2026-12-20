import { NextRequest, NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import { formatSafePhoneNumber } from "@/lib/utils";
import { siteConfig } from "@/data/siteConfig";

export interface EnquiryRecord {
  id: string;
  createdAt: string;
  name: string;
  phone: string;
  email: string;
  department: "ticketing" | "tours" | "holidays";
  targetEmail: string;
  assignedContact: string;
  serviceType?: string;
  destination?: string;
  packageTitle?: string;
  hotelRating?: string;
  hotelName?: string;
  travelMonth?: string;
  travelersCount?: string | number;
  urgentLastMinute?: boolean;
  message?: string;
  sourceUrl?: string;
  ip?: string;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    if (body._honey || body._gotcha) {
      return NextResponse.json({
        success: true,
        referenceId: "BG-SEC-" + Math.floor(1000 + Math.random() * 9000),
        message: "Enquiry received successfully.",
      });
    }

    const {
      name,
      phone,
      email = "",
      department = "tours",
      serviceType = "holiday",
      destination = "",
      packageTitle = "",
      hotelRating = "",
      hotelName = "",
      travelMonth = "",
      travelersCount = "2",
      urgentLastMinute = false,
      message = "",
      sourceUrl = "",
    } = body;

    if (!name?.trim() || !phone?.trim()) {
      return NextResponse.json(
        { error: "Please provide your name and phone number." },
        { status: 400 }
      );
    }

    const digitsOnly = String(phone).replace(/\D/g, "");
    if (digitsOnly.length < 7) {
      return NextResponse.json(
        { error: "Please enter a valid phone or WhatsApp number (at least 7 to 10 digits)." },
        { status: 400 }
      );
    }

    const cleanEmail = email?.trim() || "";
    if (cleanEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      return NextResponse.json(
        { error: "Please enter a valid email address, or leave it blank." },
        { status: 400 }
      );
    }

    const deptObj =
      siteConfig.departments.find((d) => d.id === department) ||
      siteConfig.departments[1];
    const targetEmail = deptObj.email;
    const assignedContact = `${siteConfig.shortName} ${deptObj.title} (${deptObj.email})`;

    const prefix = urgentLastMinute ? "BG-URG" : "BG";
    const todayStr = new Date().toISOString().slice(2, 10).replace(/-/g, "");
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const referenceId = `${prefix}-${todayStr}-${randomSuffix}`;
    const createdAt = new Date().toISOString();
    const cleanPhone = formatSafePhoneNumber(phone);

    const record: EnquiryRecord = {
      id: referenceId,
      createdAt,
      name: name.trim(),
      phone: cleanPhone,
      email: cleanEmail || "Not provided",
      department: department as "ticketing" | "tours" | "holidays",
      targetEmail,
      assignedContact,
      serviceType,
      destination: destination.trim(),
      packageTitle: packageTitle.trim(),
      hotelRating: hotelRating.trim(),
      hotelName: hotelName.trim(),
      travelMonth: travelMonth.trim(),
      travelersCount,
      urgentLastMinute: !!urgentLastMinute,
      message: message.trim(),
      sourceUrl,
      ip: request.headers.get("x-forwarded-for") || undefined,
    };

    try {
      const filePath = path.join(process.cwd(), "src", "data", "enquiries.json");
      let enquiries: EnquiryRecord[] = [];
      try {
        const fileContent = await fs.readFile(filePath, "utf-8");
        enquiries = JSON.parse(fileContent);
      } catch {
        enquiries = [];
      }
      enquiries.unshift(record);
      await fs.writeFile(filePath, JSON.stringify(enquiries, null, 2), "utf-8");
    } catch (fsErr) {
      console.error("Local enquiry write error:", fsErr);
    }

    const googleSheetsWebhook = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
    if (googleSheetsWebhook) {
      try {
        await fetch(googleSheetsWebhook, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(record),
        });
      } catch (sheetErr) {
        console.error("Google Sheets webhook dispatch error:", sheetErr);
      }
    }

    const emailWebhook = process.env.ENQUIRY_EMAIL_WEBHOOK_URL;
    if (emailWebhook) {
      try {
        await fetch(emailWebhook, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(record),
        });
      } catch (mailErr) {
        console.error("Email webhook dispatch error:", mailErr);
      }
    }

    return NextResponse.json({
      success: true,
      referenceId,
      assignedContact,
      targetEmail,
      urgentLastMinute: !!urgentLastMinute,
      message: urgentLastMinute
        ? "Urgent hotel request dispatched to our priority desk. We will reach out shortly."
        : "Thank you! Your travel enquiry has been received by BlueGreen Tours and Travel.",
    });
  } catch (error) {
    console.error("Enquiry API Handler Error:", error);
    return NextResponse.json(
      { error: "An unexpected error occurred. Please try again." },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    status: "online",
    service: `${siteConfig.name} Enquiry Gateway`,
    departments: siteConfig.departments.map((d) => ({
      id: d.id,
      title: d.title,
      email: d.email,
      service: d.badge,
    })),
  });
}
