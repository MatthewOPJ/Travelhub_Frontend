
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const accessToken = request.headers
      .get("cookie")
      ?.match(/access_token=([^;]+)/)?.[1];

    if (!accessToken) {
      return NextResponse.json(
        { error: "Vous devez être connecté." },
        { status: 401 }
      );
    }

    const activityData = await request.json();

    const response = await fetch(
      "http://localhost:8000/api/activities/",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${accessToken}`,
        },
        body: JSON.stringify(activityData),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json(data, {
        status: response.status,
      });
    }

    return NextResponse.json(data, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Erreur lors de la création de l'activité." },
      { status: 500 }
    );
  }
}
