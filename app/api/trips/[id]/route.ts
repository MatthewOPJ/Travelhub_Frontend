
import { NextResponse } from "next/server";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function PATCH(
  request: Request,
  context: RouteContext
) {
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

    const { id } = await context.params;
    const tripData = await request.json();

    const response = await fetch(
      `http://localhost:8000/api/trips/${id}/`,
      {
        method: "PATCH", //Patch va nous permettre de modifier l'info sans devoir TOUS renvoyer
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${accessToken}`,
        },
        body: JSON.stringify(tripData),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json(data, {
        status: response.status,
      });
    }

    return NextResponse.json(data);
  } catch {
    return NextResponse.json(
      { error: "Erreur lors de la modification du voyage." },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: Request,
  context: RouteContext
) {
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

    const { id } = await context.params;

    const response = await fetch(
      `http://localhost:8000/api/trips/${id}/`,
      {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      }
    );

    if (!response.ok) {
      const data = await response.json();

      return NextResponse.json(data, {
        status: response.status,
      });
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "Erreur lors de la suppression du voyage." },
      { status: 500 }
    );
  }
}

