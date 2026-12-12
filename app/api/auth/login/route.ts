
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json();

    const response = await fetch("http://localhost:8000/api/auth/token/", { 
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        username: email,
        password,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json(
        { error: "Courriel ou mot de passe invalide." },
        { status: response.status }
      );
    }

    const result = NextResponse.json({ success: true });
    //Ajout des cookies
    result.cookies.set("access_token", data.access, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 30,
    });

    result.cookies.set("refresh_token", data.refresh, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24,
    });

    return result;
  } catch {
    return NextResponse.json(
      { error: "Erreur de connexion au serveur." }, //Message d'erreur interne (au cas où)
      { status: 500 }
    );
  }
}
