import type { RepairRequestFormData, RepairRequestFormErrors } from "@/types";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[\d\s().+-]{10,}$/;

const ACCEPTED_IMAGE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
];

const MAX_IMAGE_SIZE_MB = 10;

export function validateRepairRequestForm(
  data: RepairRequestFormData,
  image: File | null
): RepairRequestFormErrors {
  const errors: RepairRequestFormErrors = {};

  const name = data.name.trim();
  if (!name) {
    errors.name = "Please enter your full name.";
  } else if (name.length < 2) {
    errors.name = "Name must be at least 2 characters.";
  }

  const phone = data.phone.trim();
  if (!phone) {
    errors.phone = "Please enter your phone number.";
  } else if (!PHONE_REGEX.test(phone)) {
    errors.phone = "Please enter a valid phone number.";
  }

  const email = data.email.trim();
  if (!email) {
    errors.email = "Please enter your email address.";
  } else if (!EMAIL_REGEX.test(email)) {
    errors.email = "Please enter a valid email address.";
  }

  const repairDescription = data.repairDescription.trim();
  if (!repairDescription) {
    errors.repairDescription = "Please describe the repair you need.";
  } else if (repairDescription.length < 10) {
    errors.repairDescription =
      "Please provide a bit more detail (at least 10 characters).";
  }

  if (!image) {
    errors.image = "Please upload a photo of your damaged eyewear.";
  } else if (!ACCEPTED_IMAGE_TYPES.includes(image.type)) {
    errors.image = "Please upload a JPG, PNG, WEBP, or GIF image.";
  } else if (image.size > MAX_IMAGE_SIZE_MB * 1024 * 1024) {
    errors.image = `Image must be smaller than ${MAX_IMAGE_SIZE_MB}MB.`;
  }

  return errors;
}

export function hasFormErrors(errors: RepairRequestFormErrors): boolean {
  return Object.keys(errors).length > 0;
}

export const ACCEPTED_IMAGE_ACCEPT = ACCEPTED_IMAGE_TYPES.join(",");
