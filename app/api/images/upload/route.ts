import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function POST(request: Request) {
  let uploadedFilePath: string | null = null;

  try {
    // 1. Vérifier l'authentification
    const cookieStore = await cookies();
    const accessToken = cookieStore.get("access_token")?.value;

    if (!accessToken) {
      return NextResponse.json(
        { error: "Vous devez être connecté." },
        { status: 401 }
      );
    }

    const djangoUrl = process.env.DJANGO_API_URL;

    if (!djangoUrl) {
      throw new Error("DJANGO_API_URL n'est pas configuré.");
    }

    const authResponse = await fetch(
      `${djangoUrl}/api/auth/me/`,
      {
        headers: {
          Cookie: `access_token=${accessToken}`,
        },
        cache: "no-store",
      }
    );

    if (!authResponse.ok) {
      return NextResponse.json(
        { error: "Authentification Django refusée." },
        { status: 401 }
      );
    }

    // 2. Récupérer les données du formulaire
    const formData = await request.formData();

    const file = formData.get("image");
    const resourceType = formData.get("resourceType");
    const resourceId = formData.get("resourceId");

    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: "Aucune image reçue." },
        { status: 400 }
      );
    }

    if (
      resourceType !== "trip" &&
      resourceType !== "destination"
    ) {
      return NextResponse.json(
        { error: "Type de ressource invalide." },
        { status: 400 }
      );
    }

    if (
      typeof resourceId !== "string" ||
      !/^[1-9]\d*$/.test(resourceId)
    ) {
      return NextResponse.json(
        { error: "Identifiant invalide." },
        { status: 400 }
      );
    }

    // 3. Vérifier le format et la taille de l'image
    const extensions: Record<string, string> = {
      "image/jpeg": "jpg",
      "image/png": "png",
      "image/webp": "webp",
    };

    const extension = extensions[file.type];

    if (!extension) {
      return NextResponse.json(
        { error: "Format accepté : JPG, PNG ou WEBP." },
        { status: 400 }
      );
    }

    if (file.size === 0 || file.size > 5 * 1024 * 1024) {
      return NextResponse.json(
        { error: "L'image doit peser entre 1 octet et 5 Mo." },
        { status: 400 }
      );
    }

    // 4. Déterminer le dossier et la route Django
    const folder =
      resourceType === "trip" ? "trips" : "destinations";

    const djangoEndpoint =
      resourceType === "trip"
        ? `${djangoUrl}/api/trips/${resourceId}/image/`
        : `${djangoUrl}/api/destinations/${resourceId}/image/`;

    const filePath =
      `${folder}/${resourceId}/${crypto.randomUUID()}.${extension}`;

    // 5. Téléverser l'image dans Supabase
    const { error: uploadError } = await supabase.storage
      .from("travelhub-images")
      .upload(filePath, file, {
        contentType: file.type,
        upsert: false,
      });

    if (uploadError) {
      throw uploadError;
    }

    uploadedFilePath = filePath;

    // 6. Enregistrer le chemin de l'image dans Django
    const djangoResponse = await fetch(djangoEndpoint, {
      method: "PATCH",
      headers: {
        Cookie: `access_token=${accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        image_path: filePath,
      }),
      cache: "no-store",
    });

    if (!djangoResponse.ok) {
      const errorData = await djangoResponse.json().catch(() => null);

      // Supprimer l'image si Django refuse l'enregistrement
      const { error: deleteError } = await supabase.storage
        .from("travelhub-images")
        .remove([filePath]);

      if (deleteError) {
        console.error(
          "Impossible de supprimer l'image non associée :",
          deleteError
        );
      }

      uploadedFilePath = null;

      return NextResponse.json(
        {
          error:
            errorData?.error ||
            "Django a refusé d'enregistrer le chemin de l'image.",
        },
        {
          status:
            djangoResponse.status >= 400 &&
            djangoResponse.status < 500
              ? djangoResponse.status
              : 502,
        }
      );
    }

    // 7. Confirmer le téléversement
    return NextResponse.json(
      {
        message: "Image téléversée et associée avec succès.",
        path: filePath,
        resourceType,
        resourceId,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Erreur lors du téléversement :", error);

    // Nettoyage si une erreur survient après l'upload
    if (uploadedFilePath) {
      const { error: deleteError } = await supabase.storage
        .from("travelhub-images")
        .remove([uploadedFilePath]);

      if (deleteError) {
        console.error(
          "Erreur lors du nettoyage Supabase :",
          deleteError
        );
      }
    }

    return NextResponse.json(
      { error: "Impossible de téléverser l'image." },
      { status: 500 }
    );
  }
}
