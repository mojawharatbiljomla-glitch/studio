
"use client";

import { useEffect, useState, useRef, useTransition } from "react";
import Image from "next/image";
import {
  getImagePlaceholders,
  updateImagePlaceholder,
} from "./actions";
import type { ImagePlaceholder } from "@/lib/placeholder-images";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Separator } from "@/components/ui/separator";
import { Loader2, Upload } from "lucide-react";
import { toast } from "@/hooks/use-toast";

export default function ImageSettingsPage() {
  const [images, setImages] = useState<ImagePlaceholder[]>([]);
  const [loading, setLoading] = useState(true);
  const [isPending, startTransition] = useTransition();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [activeImageId, setActiveImageId] = useState<string | null>(null);

  useEffect(() => {
    async function fetchImages() {
      setLoading(true);
      const fetchedImages = await getImagePlaceholders();
      setImages(fetchedImages);
      setLoading(false);
    }
    fetchImages();
  }, []);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && activeImageId) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const dataUrl = e.target?.result as string;
        startTransition(async () => {
          const result = await updateImagePlaceholder(activeImageId, dataUrl);
          if (result.success) {
            toast({
              title: "تم تحديث الصورة",
              description: result.message,
            });
            // Force a full reload to see changes everywhere
            window.location.reload();
          } else {
            toast({
              variant: "destructive",
              title: "فشل تحديث الصورة",
              description: result.message,
            });
          }
        });
      };
      reader.readAsDataURL(file);
    }
    // Reset file input
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
    setActiveImageId(null);
  };

  const handleButtonClick = (id: string) => {
    setActiveImageId(id);
    fileInputRef.current?.click();
  };

  if (loading) {
    return (
      <div className="space-y-6 p-4 md:p-8">
        <Skeleton className="h-8 w-1/3" />
        <Skeleton className="h-4 w-2/3" />
        <Separator />
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {[...Array(8)].map((_, i) => (
            <Card key={i}>
              <CardHeader>
                <Skeleton className="h-6 w-1/2" />
              </CardHeader>
              <CardContent>
                <Skeleton className="aspect-video w-full" />
                <Skeleton className="h-10 w-full mt-4" />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 p-4 md:p-8">
      <div>
        <h3 className="text-lg font-medium">إدارة الصور</h3>
        <p className="text-sm text-muted-foreground">
          قم بتعديل الصور المستخدمة في أجزاء مختلفة من الموقع.
        </p>
      </div>
      <Separator />

      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="image/*"
        className="hidden"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {images.map((image) => (
          <Card key={image.id}>
            <CardHeader>
              <CardTitle className="text-base capitalize">
                {image.description}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="relative aspect-video w-full overflow-hidden rounded-md border mb-4">
                <Image
                  src={image.imageUrl}
                  alt={image.description}
                  fill
                  className="object-contain p-2"
                />
              </div>
              <Button
                className="w-full"
                variant="outline"
                onClick={() => handleButtonClick(image.id)}
                disabled={isPending && activeImageId === image.id}
              >
                {isPending && activeImageId === image.id ? (
                  <Loader2 className="ml-2 h-4 w-4 animate-spin" />
                ) : (
                  <Upload className="ml-2 h-4 w-4" />
                )}
                تغيير الصورة
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
