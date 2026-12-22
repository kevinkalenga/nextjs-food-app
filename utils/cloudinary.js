
export const uploadImageToCloudinary = async (imageFile) => {
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME;

  if (!cloudName) {
    throw new Error("Cloudinary Cloud Name is missing.");
  }

  if (!imageFile || !imageFile.type.startsWith("image/")) {
    throw new Error("Invalid image file.");
  }

  if (imageFile.size > 5 * 1024 * 1024) {
    throw new Error("Image must be less than 5MB.");
  }

  const formData = new FormData();

  formData.append("file", imageFile);
  formData.append("upload_preset", "profile_upload");

  try {
    const url = `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`;

    console.log("Uploading to:", url);

    const response = await fetch(url, {
      method: "POST",
      body: formData,
    });

    const responseText = await response.text();

    console.log("HTTP STATUS:", response.status);
    console.log("RESPONSE URL:", response.url);
    console.log("CONTENT TYPE:", response.headers.get("content-type"));
    console.log("RESPONSE:", responseText);

    const contentType = response.headers.get("content-type") || "";

    if (!contentType.includes("application/json")) {
      throw new Error(
        `Server returned HTML or invalid response. Status: ${response.status}`
      );
    }

    const data = JSON.parse(responseText);

    if (!response.ok) {
      throw new Error(
        data?.error?.message || `Upload failed: ${response.status}`
      );
    }

    if (!data.secure_url) {
      throw new Error("Cloudinary URL not found.");
    }

    return data.secure_url;

  } catch (error) {
    console.error("Cloudinary upload error:", error);
    throw error;
  }
};

export const handleImageChange = (
  event,
  setImageFile,
  setImagePreview
) => {
  const file = event.target.files?.[0];

  if (!file) return;

  if (!file.type.startsWith("image/")) {
    event.target.value = "";
    throw new Error("Only image files are allowed.");
  }

  if (file.size > 5 * 1024 * 1024) {
    event.target.value = "";
    throw new Error("Image must be less than 5MB.");
  }

  setImageFile(file);

  const reader = new FileReader();

  reader.onloadend = () => {
    setImagePreview(reader.result);
  };

  reader.readAsDataURL(file);
};
