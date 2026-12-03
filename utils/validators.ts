import { matchIsValidTel, MuiTelInputInfo } from "mui-tel-input";
export {
  isValidEmail,
  isValidName,
  sanitizeEmailInput,
  sanitizeNameInput,
} from "./inputValidators";
export { generateSlug } from "./generateSlug";

// Max national digit count per country code
const COUNTRY_MAX_DIGITS: Record<string, number> = {
  IN: 10, // India: 10 digits
  US: 10, // United States: 10 digits
  CA: 10, // Canada: 10 digits
  GB: 10, // UK: 10 digits
  AU: 9, // Australia: 9 digits
  DE: 11, // Germany: 11 digits
  FR: 9, // France: 9 digits
  AE: 9, // UAE: 9 digits
  SA: 9, // Saudi Arabia: 9 digits
  SG: 8, // Singapore: 8 digits
  NZ: 9, // New Zealand: 9 digits
  PK: 10, // Pakistan: 10 digits
  BD: 10, // Bangladesh: 10 digits
};

/**
 * Validates phone numbers using mui-tel-input's matchIsValidTel validator
 */
export const isValidPhone = (phone: string | null | undefined): boolean => {
  if (!phone || typeof phone !== "string") return false;
  const digitsOnly = phone.replace(/\D/g, "");
  if (digitsOnly.length < 10) return false;
  try {
    return matchIsValidTel(phone);
  } catch (e) {
    return digitsOnly.length >= 10;
  }
};

/**
 * Restricts phone number typing to the selected country's exact max digit length.
 */
export const sanitizePhoneInput = (
  value: string,
  info?: MuiTelInputInfo,
): string => {
  if (!value) return value;

  const countryCode = info?.countryCode || "US";
  const maxDigits = COUNTRY_MAX_DIGITS[countryCode] || 10;

  if (info && info.nationalNumber) {
    const nationalDigits = info.nationalNumber.replace(/\D/g, "");
    if (nationalDigits.length > maxDigits) {
      const trimmedNational = nationalDigits.slice(0, maxDigits);
      const callingCode = info.countryCallingCode
        ? `+${info.countryCallingCode}`
        : "";
      return `${callingCode} ${trimmedNational}`.trim();
    }
  }

  return value;
};
