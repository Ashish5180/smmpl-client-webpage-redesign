import { z } from "zod";
import { isValidPhoneNumber } from "libphonenumber-js/min";
import type { FieldError, FieldErrors, Resolver } from "react-hook-form";
import { RESUME_FILE_RULES } from "./careers-config";

export const careerApplicationSchema = z.object({
  role: z.string().trim().min(1, "Please select a role."),
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(120, "Name must be 120 characters or fewer."),
  email: z.string().trim().email("Please enter a valid email address."),
  phone: z
    .string()
    .trim()
    .min(1, "Please enter your phone number.")
    .refine(
      (val) => isValidPhoneNumber(val),
      "Please enter a valid phone number with country code."
    ),
  experience: z
    .string()
    .trim()
    .min(1, "Please enter your years of experience.")
    .max(60, "Experience note must be 60 characters or fewer."),
  note: z
    .string()
    .trim()
    .max(600, "Note must be 600 characters or fewer."),
  website: z.string(), // Honeypot anti-spam field
});

export type CareerFormValues = z.infer<typeof careerApplicationSchema>;

export const CAREERS_DEFAULT_VALUES: CareerFormValues = {
  role: "",
  name: "",
  email: "",
  phone: "",
  experience: "",
  note: "",
  website: "",
};

export const careersZodResolver: Resolver<CareerFormValues> = async (values) => {
  const result = careerApplicationSchema.safeParse(values);
  if (result.success) {
    return { values: result.data, errors: {} };
  }

  const errors: FieldErrors<CareerFormValues> = {};
  for (const issue of result.error.issues) {
    const fieldName = issue.path[0];
    if (typeof fieldName === "string" && fieldName in CAREERS_DEFAULT_VALUES) {
      const key = fieldName as keyof CareerFormValues;
      if (!errors[key]) {
        const err: FieldError = {
          type: issue.code,
          message: issue.message,
        };
        errors[key] = err;
      }
    }
  }

  return { values: {}, errors };
};

export function validateResumeFile(file: {
  name: string;
  size: number;
}): string | null {
  const lower = file.name.toLowerCase();
  const hasValidExt = RESUME_FILE_RULES.acceptedExtensions.some((ext) =>
    lower.endsWith(ext)
  );
  if (!hasValidExt) {
    return `"${file.name}" is not a supported resume format (${RESUME_FILE_RULES.acceptedDisplay}).`;
  }
  if (file.size > RESUME_FILE_RULES.maxFileSizeBytes) {
    return `"${file.name}" exceeds the ${RESUME_FILE_RULES.maxFileSizeLabel} limit.`;
  }
  return null;
}
