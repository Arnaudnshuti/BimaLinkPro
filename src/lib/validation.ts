import { z } from "zod";

// Email validation
export const emailSchema = z
  .string()
  .min(1, "Email is required")
  .email("Please enter a valid email address")
  .toLowerCase()
  .trim();

// Password validation with strength requirements
export const passwordSchema = z
  .string()
  .min(8, "Password must be at least 8 characters")
  .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
  .regex(/[a-z]/, "Password must contain at least one lowercase letter")
  .regex(/[0-9]/, "Password must contain at least one number")
  .regex(/[^A-Za-z0-9]/, "Password must contain at least one special character");

// Phone validation (Rwanda format)
export const phoneSchema = z
  .string()
  .min(1, "Phone number is required")
  .regex(/^(\+250|250|0)?[7][0-9]{8}$/, "Please enter a valid Rwanda phone number (e.g., +250788123456)");

// Name validation
export const nameSchema = z
  .string()
  .min(2, "Name must be at least 2 characters")
  .max(50, "Name must not exceed 50 characters")
  .regex(/^[a-zA-Z\s'-]+$/, "Name can only contain letters, spaces, hyphens, and apostrophes");

// OTP validation
export const otpSchema = z
  .string()
  .length(6, "OTP must be exactly 6 digits")
  .regex(/^\d{6}$/, "OTP must contain only numbers");

// Login schema
export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, "Password is required"),
});

// Registration schema
export const registerSchema = z.object({
  name: nameSchema,
  email: emailSchema,
  password: passwordSchema,
  phone: phoneSchema.optional(),
  confirmPassword: z.string().optional(),
}).refine((data) => {
  if (data.confirmPassword !== undefined) {
    return data.password === data.confirmPassword;
  }
  return true;
}, {
  message: "Passwords do not match",
  path: ["confirmPassword"],
});

// Claim schema
export const claimSchema = z.object({
  policyId: z.string().min(1, "Please select a policy"),
  type: z.string().min(1, "Claim type is required"),
  amount: z.number().min(1000, "Amount must be at least FRW 1,000").max(100000000, "Amount exceeds maximum limit"),
  description: z.string().min(10, "Description must be at least 10 characters").max(1000, "Description is too long"),
});

// Policy purchase schema
export const purchaseSchema = z.object({
  productId: z.string().min(1, "Please select a product"),
  paymentMethod: z.enum(["mtn-momo", "airtel-money", "card"]).refine((val) => val !== undefined, {
    message: "Please select a payment method",
  }),
});

export type LoginFormData = z.infer<typeof loginSchema>;
export type RegisterFormData = z.infer<typeof registerSchema>;
export type ClaimFormData = z.infer<typeof claimSchema>;
export type PurchaseFormData = z.infer<typeof purchaseSchema>;

