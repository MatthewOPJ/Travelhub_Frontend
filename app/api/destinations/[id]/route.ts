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
    const destinationData = await request.json();

    const response = await fetch(
      `http://localhost:8000/api/destinations/${id}/`,
      {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${accessToken}`,
        },
        body: JSON.stringify(destinationData),
      }
    );

    const data = await response.json();

    return NextResponse.json(data, {
      status: response.status,
    });
  } catch {
    return NextResponse.json(
      { error: "Erreur lors de la modification de la destination." },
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
      `http://localhost:8000/api/destinations/${id}/`,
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
      { error: "Erreur lors de la suppression de la destination." },
      { status: 500 }
    );
  }
}