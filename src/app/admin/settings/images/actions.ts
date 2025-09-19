
"use server";

import * as fs from "fs/promises";
import path from "path";
import type { ImagePlaceholder } from "@/lib/placeholder-images";

const imagesFilePath = path.join(process.cwd(), "src/lib/placeholder-images.json");

export async function getImagePlaceholders(): Promise<ImagePlaceholder[]> {
  try {
    const fileContent = await fs.readFile(imagesFilePath, "utf-8");
    const data = JSON.parse(fileContent);
    return data.placeholderImages || [];
  } catch (error) {
    console.error("Failed to read image placeholders:", error);
    return [];
  }
}

export async function updateImagePlaceholder(
  id: string,
  newImageUrl: string
): Promise<{ success: boolean; message: string }> {
  try {
    const fileContent = await fs.readFile(imagesFilePath, "utf-8");
    const data = JSON.parse(fileContent);

    const imageIndex = data.placeholderImages.findIndex(
      (img: ImagePlaceholder) => img.id === id
    );

    if (imageIndex === -1) {
      return { success: false, message: "لم يتم العثور على الصورة." };
    }

    data.placeholderImages[imageIndex].imageUrl = newImageUrl;
    
    // Also update the hint to reflect it's a custom upload
    data.placeholderImages[imageIndex].imageHint = "custom image";


    await fs.writeFile(imagesFilePath, JSON.stringify(data, null, 2));

    return { success: true, message: "تم تحديث الصورة بنجاح." };
  } catch (error) {
    console.error("Failed to update image placeholder:", error);
    return {
      success: false,
      message: "حدث خطأ أثناء تحديث الصورة.",
    };
  }
}
