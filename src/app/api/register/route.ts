import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { hashPassword } from "@/lib/hash";
import { BloodGroup } from "@prisma/client";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, password, role, bloodGroup } = body;

    if (!name || !email || !password) {
      return NextResponse.json({ message: "Missing required fields" }, { status: 400 });
    }

    const userRole = role || "USER";
    const needsPersonalBloodGroup = userRole === "USER" || userRole === "DONOR";

    if (needsPersonalBloodGroup) {
      if (!bloodGroup) {
        return NextResponse.json({ message: "Please select a blood group" }, { status: 400 });
      }
      if (!Object.values(BloodGroup).includes(bloodGroup)) {
        return NextResponse.json({ message: "Invalid blood group" }, { status: 400 });
      }
    }

    // Check if user exists
    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return NextResponse.json({ message: "User already exists" }, { status: 409 });
    }

    // Hash password
    const hashedPassword = await hashPassword(password);

    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        role: userRole,
        bloodGroup: needsPersonalBloodGroup ? bloodGroup : null,
        ...(userRole === "DONOR" && {
          donorProfile: {
            create: {
              bloodGroup,
              city: "",
              state: "",
            }
          }
        }),
        ...(userRole === "HOSPITAL" && {
          hospitalProfile: {
            create: { city: "", state: "" }
          }
        }),
        ...(userRole === "BLOOD_BANK" && {
          bloodBankProfile: {
            create: { city: "", state: "" }
          }
        })
      },
    });

    return NextResponse.json(
      { message: "User created successfully", user: { id: user.id, email: user.email, role: user.role } },
      { status: 201 }
    );
  } catch (error: unknown) {
    console.error("Registration error:", error);
    const err = error as { code?: string; message?: string };
    if (err?.code === "P2002") {
      return NextResponse.json(
        { message: "User already exists" },
        { status: 409 }
      );
    }
    if (err?.code === "P2022") {
      return NextResponse.json(
        { message: "Database schema is out of sync (missing column). Please run prisma db push." },
        { status: 500 }
      );
    }
    return NextResponse.json(
      { message: err?.message ? `Registration failed: ${err.message}` : "Internal server error" },
      { status: 500 }
    );
  }
}
