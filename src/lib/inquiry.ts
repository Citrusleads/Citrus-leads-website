export const SERVICE_AREAS = [
  "Orange County",
  "Seminole County",
  "Osceola County",
  "Brevard County",
  "Multiple Central Florida counties",
] as const;

export type ServiceArea = (typeof SERVICE_AREAS)[number];

export type InquiryInput = {
  name: string;
  companyName: string;
  phone: string;
  email: string;
  serviceArea: string;
  monthlyLeadGoal: string;
  website?: string;
};

export type InquiryRecord = {
  name: string;
  companyName: string;
  phone: string;
  email: string;
  serviceArea: ServiceArea;
  monthlyLeadGoal: number;
};

export type FieldErrors = Partial<Record<keyof InquiryInput, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_DIGITS = /^\d{10,11}$/;

function digitsOnly(value: string): string {
  return value.replace(/\D/g, "");
}

export function validateInquiry(input: InquiryInput): {
  ok: true;
  data: InquiryRecord;
} | {
  ok: false;
  errors: FieldErrors;
} {
  const errors: FieldErrors = {};
  const name = input.name.trim();
  const companyName = input.companyName.trim();
  const phone = input.phone.trim();
  const email = input.email.trim().toLowerCase();
  const serviceArea = input.serviceArea.trim();
  const monthlyLeadGoalRaw = input.monthlyLeadGoal.trim();

  if (name.length < 2 || name.length > 80) {
    errors.name = "Enter your name.";
  }
  if (companyName.length < 2 || companyName.length > 120) {
    errors.companyName = "Enter your company name.";
  }

  const phoneDigits = digitsOnly(phone);
  if (!PHONE_DIGITS.test(phoneDigits) || (phoneDigits.length === 11 && !phoneDigits.startsWith("1"))) {
    errors.phone = "Enter a valid phone number.";
  }

  if (!EMAIL_PATTERN.test(email) || email.length > 120) {
    errors.email = "Enter a valid email address.";
  }

  if (!SERVICE_AREAS.includes(serviceArea as ServiceArea)) {
    errors.serviceArea = "Choose the service area you cover.";
  }

  const monthlyLeadGoal = Number(monthlyLeadGoalRaw);
  if (!Number.isInteger(monthlyLeadGoal) || monthlyLeadGoal < 1 || monthlyLeadGoal > 200) {
    errors.monthlyLeadGoal = "Enter a monthly lead goal between 1 and 200.";
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    data: {
      name,
      companyName,
      phone: phoneDigits.length === 11 ? phoneDigits.slice(1) : phoneDigits,
      email,
      serviceArea: serviceArea as ServiceArea,
      monthlyLeadGoal,
    },
  };
}

export function buildInquiryMailto(data: InquiryRecord): string {
  const subject = `Market check request from ${data.companyName}`;
  const body = [
    `Name: ${data.name}`,
    `Company: ${data.companyName}`,
    `Phone: ${data.phone}`,
    `Email: ${data.email}`,
    `Service area: ${data.serviceArea}`,
    `Monthly lead goal: ${data.monthlyLeadGoal}`,
  ].join("\n");

  return `mailto:kenny@citrusleads.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
