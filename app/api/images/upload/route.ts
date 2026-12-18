
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function POST(request: Request) {
  try {
    // 1. Vérifier la connexion Django
    const cookieStore = await cookies();
    const accessToken = cookieStore.get("access_token")?.value;

    if (!accessToken) {
      return NextResponse.json(
        { error: "Vous devez être connecté." },
        { status: 401 }
      );
    }

    const djangoResponse = await fetch(
      `${process.env.DJANGO_API_URL}/api/auth/me/`,
      {
        headers: {
          Cookie: `access_token=${accessToken}`,
        },
        cache: "no-store",
      }
    );

    if (!djangoResponse.ok) {
      return NextResponse.json(
        { error: "Authentification Django refusée." },
        { status: 401 }
      );
    }

    // 2. Récupérer et vérifier l'image
    const formData = await request.formData();
    const file = formData.get("image");

    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: "Aucune image reçue." },
        { status: 400 }
      );
    }

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
    ];

    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json(
        { error: "Format d'image non accepté." },
        { status: 400 }
      );
    }

    if (file.size > 5 * 1024 * 1024) {
      return NextResponse.json(
        { error: "L'image ne doit pas dépasser 5 Mo." },
        { status: 400 }
      );
    }

    // 3. Envoyer l'image dans Supabase Storage
    const extension = {
      "image/jpeg": "jpg",
      "image/png": "png",
      "image/webp": "webp",
    }[file.type];

    const filePath = `${crypto.randomUUID()}.${extension}`;

    const { error } = await supabase.storage
      .from("travelhub-images")
      .upload(filePath, file, {
        contentType: file.type,
        upsert: false,
      });

    if (error) {
      throw error;
    }

    return NextResponse.json(
      {
        message: "Image téléversée avec succès.",
        path: filePath,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Erreur lors du téléversement :", error);

    return NextResponse.json(
      { error: "Impossible de téléverser l'image." },
      { status: 500 }
    );
  }
}
