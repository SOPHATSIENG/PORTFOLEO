const maxBytes = 512 * 1024;

export async function optimizeImage(file: File, photo: boolean): Promise<Blob> {
  if (file.size > 30 * 1024 ** 2)
    throw Error(
      `This file is ${(file.size / 1024 ** 2).toFixed(1)} MiB. Choose an image up to 30 MiB.`,
    );
  // Camera files may arrive with a missing or inaccurate browser MIME type.
  const header = new Uint8Array(await file.slice(0, 12).arrayBuffer());
  const signature = String.fromCharCode(...header);
  let type: string;
  if (signature.startsWith("\xff\xd8\xff")) type = "image/jpeg";
  else if (signature.startsWith("\x89PNG\r\n\x1a\n")) type = "image/png";
  else if (signature.startsWith("RIFF") && signature.endsWith("WEBP"))
    type = "image/webp";
  else
    throw Error(
      "Unsupported image format. Export the photo as JPEG, PNG or WebP and try again.",
    );
  const source = file.slice(0, file.size, type);
  const image = await createImageBitmap(source).catch(() => {
    throw Error(
      "Your browser could not open this image. Try exporting a smaller JPEG.",
    );
  });
  try {
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    if (!ctx) throw Error("Image processing unavailable.");
    const longest = Math.max(image.width, image.height);
    for (const size of photo ? [960, 800, 640] : [1800, 1500, 1200, 960]) {
      const scale = Math.min(1, size / longest);
      canvas.width = Math.max(1, Math.round(image.width * scale));
      canvas.height = Math.max(1, Math.round(image.height * scale));
      ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
      for (const quality of [0.86, 0.74, 0.62]) {
        const result = await new Promise<Blob | null>((resolve) =>
          canvas.toBlob(resolve, "image/webp", quality),
        );
        if (
          scale === 1 &&
          file.size <= maxBytes &&
          (!result || file.size <= result.size)
        )
          return source;
        if (result?.type === "image/webp" && result.size <= maxBytes)
          return result;
      }
    }
    throw Error(
      "Could not fit this image into 512 KiB. Choose a smaller image.",
    );
  } finally {
    image.close();
  }
}
