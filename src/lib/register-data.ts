export const REGISTRATION_STEPS = [
  { id: 1, label: "Basic Info" },
  { id: 2, label: "Intake Form" },
  { id: 3, label: "Consent" },
  { id: 4, label: "Complete" },
] as const;

export const MARITAL_STATUS_OPTIONS = [
  { value: "", label: "Select..." },
  { value: "single", label: "Single" },
  { value: "married", label: "Married" },
  { value: "divorced", label: "Divorced" },
  { value: "widowed", label: "Widowed" },
  { value: "separated", label: "Separated" },
  { value: "prefer-not-to-say", label: "Prefer not to say" },
];

export const EDUCATION_OPTIONS = [
  { value: "", label: "Select..." },
  { value: "high-school", label: "High School" },
  { value: "diploma", label: "Diploma" },
  { value: "bachelors", label: "Bachelor's Degree" },
  { value: "masters", label: "Master's Degree" },
  { value: "doctorate", label: "Doctorate / PhD" },
  { value: "other", label: "Other" },
];

export const GENDER_OPTIONS = [
  { value: "male", label: "Male" },
  { value: "female", label: "Female" },
  { value: "other", label: "Other" },
];

export const CONTACT_MODE_OPTIONS = [
  { value: "video", label: "Video Call" },
  { value: "phone", label: "Phone Call" },
];

export const CONSENT_ITEMS = [
  "I understand that therapy sessions at II अवलोकनम् II are confidential, subject to legal and ethical limits.",
  "I consent to online sessions via Google Meet and agree to maintain a private, uninterrupted space during sessions.",
  "I understand that registration information will be reviewed by the therapist before approval.",
  "I agree to the session fee and cancellation policy communicated during onboarding.",
];

export const initialRegistrationForm = {
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
  dateOfBirth: "",
  gender: "",
  maritalStatus: "",
  placeOfResidence: "",
  education: "",
  employmentStatus: "",
  phone: "",
  alternateContact: "",
  preferredContactMode: "video",
  referralSource: "",
  concern: "",
  sessionType: "individual",
  preferredTiming: "",
  additionalNotes: "",
  consentAccepted: false,
};

export type RegistrationFormState = typeof initialRegistrationForm;
