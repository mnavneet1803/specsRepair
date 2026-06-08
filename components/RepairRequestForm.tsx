"use client";

import { useRef, useState } from "react";
import {
  ACCEPTED_IMAGE_ACCEPT,
  hasFormErrors,
  validateRepairRequestForm,
} from "@/lib/form-validation";
import { cn } from "@/lib/utils";
import type { RepairRequestFormData, RepairRequestFormErrors } from "@/types";

interface RepairRequestFormProps {
  defaultRepairDescription?: string;
}

const initialFormState: RepairRequestFormData = {
  name: "",
  email: "",
  phone: "",
  repairDescription: "",
};

const inputClassName = "input-field";

const labelClassName = "block text-base font-semibold text-gray-900";

export default function RepairRequestForm({
  defaultRepairDescription = "",
}: RepairRequestFormProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [formData, setFormData] = useState<RepairRequestFormData>({
    ...initialFormState,
    repairDescription: defaultRepairDescription,
  });
  const [image, setImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [errors, setErrors] = useState<RepairRequestFormErrors>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle"
  );
  const [errorMessage, setErrorMessage] = useState("");

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  }

  function handleImageChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0] ?? null;
    setImage(file);
    setErrors((prev) => ({ ...prev, image: undefined }));

    if (imagePreview) {
      URL.revokeObjectURL(imagePreview);
    }

    setImagePreview(file ? URL.createObjectURL(file) : null);
  }

  function clearImage() {
    setImage(null);
    if (imagePreview) {
      URL.revokeObjectURL(imagePreview);
    }
    setImagePreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMessage("");

    const validationErrors = validateRepairRequestForm(formData, image);
    if (hasFormErrors(validationErrors)) {
      setErrors(validationErrors);
      return;
    }

    setStatus("loading");

    try {
      const payload = new FormData();
      payload.append("name", formData.name.trim());
      payload.append("phone", formData.phone.trim());
      payload.append("email", formData.email.trim());
      payload.append("repairDescription", formData.repairDescription.trim());
      if (image) {
        payload.append("image", image);
      }

      const response = await fetch("/api/repair-request", {
        method: "POST",
        body: payload,
      });

      const result = await response.json();

      if (!response.ok) {
        if (result.errors) {
          setErrors(result.errors);
        }
        setErrorMessage(
          result.message ?? "Unable to submit your request. Please try again."
        );
        setStatus("error");
        return;
      }

      setStatus("success");
    } catch {
      setErrorMessage(
        "Network error. Please check your connection and try again."
      );
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div
        className="rounded-2xl border-2 border-green-200 bg-green-50 p-8 text-center sm:p-10"
        role="status"
        aria-live="polite"
      >
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-green-600">
          <CheckIcon className="h-8 w-8" />
        </div>
        <h3 className="mt-5 text-2xl font-bold text-green-900">
          Request Received
        </h3>
        <p className="mt-3 text-lg leading-relaxed text-green-800">
          Thank you, {formData.name.split(" ")[0] || "there"}! Our repair
          specialist will review your photo and contact you shortly with options.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-6 surface-card p-6 sm:p-8"
    >
      <div>
        <label htmlFor="name" className={labelClassName}>
          Full Name
        </label>
        <input
          type="text"
          id="name"
          name="name"
          autoComplete="name"
          value={formData.name}
          onChange={handleChange}
          disabled={status === "loading"}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "name-error" : undefined}
          className={cn(inputClassName, errors.name && "input-field-error")}
          placeholder="John Smith"
        />
        {errors.name && (
          <p id="name-error" className="mt-2 text-sm font-medium text-red-600">
            {errors.name}
          </p>
        )}
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="phone" className={labelClassName}>
            Phone Number
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            autoComplete="tel"
            inputMode="tel"
            value={formData.phone}
            onChange={handleChange}
            disabled={status === "loading"}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "phone-error" : undefined}
            className={cn(inputClassName, errors.phone && "input-field-error")}
            placeholder="(780) 555-0123"
          />
          {errors.phone && (
            <p id="phone-error" className="mt-2 text-sm font-medium text-red-600">
              {errors.phone}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="email" className={labelClassName}>
            Email Address
          </label>
          <input
            type="email"
            id="email"
            name="email"
            autoComplete="email"
            inputMode="email"
            value={formData.email}
            onChange={handleChange}
            disabled={status === "loading"}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            className={cn(inputClassName, errors.email && "input-field-error")}
            placeholder="you@email.com"
          />
          {errors.email && (
            <p id="email-error" className="mt-2 text-sm font-medium text-red-600">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="repairDescription" className={labelClassName}>
          Repair Description
        </label>
        <textarea
          id="repairDescription"
          name="repairDescription"
          rows={5}
          value={formData.repairDescription}
          onChange={handleChange}
          disabled={status === "loading"}
          aria-invalid={Boolean(errors.repairDescription)}
          aria-describedby={
            errors.repairDescription ? "repairDescription-error" : undefined
          }
          className={cn(
            inputClassName,
            "resize-y min-h-[8rem]",
            errors.repairDescription && "input-field-error"
          )}
          placeholder="Describe the damage — broken hinge, bent frame, missing nose pad, etc."
        />
        {errors.repairDescription && (
          <p
            id="repairDescription-error"
            className="mt-2 text-sm font-medium text-red-600"
          >
            {errors.repairDescription}
          </p>
        )}
      </div>

      <div>
        <span className={labelClassName}>Image Upload</span>
        <div
          className={cn(
            "mt-2 rounded-xl border-2 border-dashed p-6 text-center transition-[border-color,background-color,box-shadow] duration-200",
            errors.image
              ? "border-red-300 bg-red-50"
              : "border-brand-200 bg-brand-50/50 hover:border-brand-400 hover:shadow-sm"
          )}
        >
          {imagePreview ? (
            <div className="space-y-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={imagePreview}
                alt="Preview of uploaded eyewear damage"
                className="mx-auto max-h-48 rounded-lg object-contain"
              />
              <p className="text-sm font-medium text-gray-700">{image?.name}</p>
              <button
                type="button"
                onClick={clearImage}
                disabled={status === "loading"}
                className="link-underline text-base font-semibold text-brand-700 hover:text-brand-800"
              >
                Remove photo
              </button>
            </div>
          ) : (
            <>
              <CameraIcon className="mx-auto h-10 w-10 text-brand-600" />
              <p className="mt-3 text-base font-semibold text-gray-900">
                Upload a photo of your damaged eyewear
              </p>
              <p className="mt-1 text-sm text-gray-600">
                JPG, PNG, or WEBP — max 10MB
              </p>
              <label className="btn-primary mt-4 cursor-pointer">
                Choose Photo
                <input
                  ref={fileInputRef}
                  type="file"
                  name="image"
                  accept={ACCEPTED_IMAGE_ACCEPT}
                  onChange={handleImageChange}
                  disabled={status === "loading"}
                  className="sr-only"
                  aria-invalid={Boolean(errors.image)}
                  aria-describedby={errors.image ? "image-error" : undefined}
                />
              </label>
            </>
          )}
        </div>
        {errors.image && (
          <p id="image-error" className="mt-2 text-sm font-medium text-red-600">
            {errors.image}
          </p>
        )}
      </div>

      {status === "error" && errorMessage && (
        <div
          className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-base font-medium text-red-700"
          role="alert"
        >
          {errorMessage}
        </div>
      )}

      <button
        type="submit"
        disabled={status === "loading"}
        className="btn-primary min-h-[3.5rem] w-full gap-3 px-8 text-lg"
      >
        {status === "loading" ? (
          <>
            <LoadingSpinner />
            Submitting…
          </>
        ) : (
          "Get Repair Assistance"
        )}
      </button>
    </form>
  );
}

function LoadingSpinner() {
  return (
    <svg
      className="h-5 w-5 animate-spin"
      fill="none"
      viewBox="0 0 24 24"
      aria-hidden
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
      />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
      />
    </svg>
  );
}

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={2.5}
      stroke="currentColor"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
    </svg>
  );
}

function CameraIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.75}
      stroke="currentColor"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M16.5 12.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0z"
      />
    </svg>
  );
}
