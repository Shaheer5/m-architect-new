async function shrink(file) {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, 1280 / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);

  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);

  const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.7));
  return new File([blob], file.name.replace(/\.\w+$/, "") + ".jpg", { type: "image/jpeg" });
}

export async function sendEnquiry(formData, files) {
  let photos;
  try {
    photos = await Promise.all(files.map(shrink));
  } catch {
    throw new Error("One of the pictures could not be read. Please use JPG, PNG or WEBP.");
  }

  if (photos.reduce((total, p) => total + p.size, 0) > 4_000_000) {
    throw new Error("The pictures are too large. Please remove one or two.");
  }
  photos.forEach((p) => formData.append("sitePictures[]", p));

  const res = await fetch("/contact.php", { method: "POST", body: formData });
  const body = await res.json().catch(() => ({}));
  if (!res.ok || !body.ok) {
    throw new Error(body.error || "Could not send your message. Please try again.");
  }
}