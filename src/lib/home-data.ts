import {
  User,
  Users,
  Baby,
  Sparkles,
  Brain,
  Heart,
  Shield,
  Clock,
  MapPin,
  Lock,
  type LucideIcon,
} from "lucide-react";

export const trustBadges = [
  "Fully Confidential",
  "Online via Google Meet",
  "Person-Centred",
];

export const heroStats = [
  { icon: Shield, value: "100%", label: "Confidential" },
  { icon: Clock, value: "24/7", label: "Portal Access" },
  { icon: MapPin, value: "IST", label: "Kolkata Based" },
  { icon: Lock, value: "Secure", label: "Encrypted Portal" },
];

export const howItWorks = [
  {
    step: "01",
    title: "Register",
    description:
      "Complete a brief multi-step registration including an intake questionnaire and consent form. Your information remains strictly confidential.",
  },
  {
    step: "02",
    title: "Book a Session",
    description:
      "Once approved, browse available time slots on the calendar and request a consultation. Sessions are held online via Google Meet.",
  },
  {
    step: "03",
    title: "Grow at Your Pace",
    description:
      "Access resources, write reflective letters, chat with your therapist, and track your journey — all within one secure, private space.",
  },
];

export const practicePillars = [
  {
    title: "Person-Centred",
    description:
      "You are at the heart of every decision. Your needs guide the therapeutic process.",
  },
  {
    title: "Confidential",
    description:
      "All sessions and communications are fully private and securely encrypted.",
  },
  {
    title: "Evidence-Based",
    description:
      "Therapeutic modalities grounded in current research and best practices.",
  },
  {
    title: "Online Sessions",
    description:
      "Connect from anywhere via Google Meet. Flexible scheduling around your life.",
  },
];

export const homeServices: {
  icon: LucideIcon;
  title: string;
  description: string;
  href: string;
}[] = [
  {
    icon: User,
    title: "Individual Therapy",
    description:
      "One-on-one support for personal growth, anxiety, depression, and life transitions.",
    href: "/booking",
  },
  {
    icon: Users,
    title: "Couples Therapy",
    description:
      "Rebuild connection, improve communication, and navigate challenges together.",
    href: "/booking",
  },
  {
    icon: Baby,
    title: "Child Therapy",
    description:
      "Gentle, age-appropriate support for children and adolescents in a safe environment.",
    href: "/booking",
  },
  {
    icon: Sparkles,
    title: "Emotional Wellness",
    description:
      "Holistic practices to nurture emotional balance and long-term wellbeing.",
    href: "/resources",
  },
  {
    icon: Brain,
    title: "Stress Management",
    description:
      "Practical tools and therapeutic techniques to reduce overwhelm and restore calm.",
    href: "/resources",
  },
  {
    icon: Heart,
    title: "Anxiety Support",
    description:
      "Compassionate guidance to understand anxiety and develop lasting coping strategies.",
    href: "/booking",
  },
];

export const stats = [
  { value: "12+", label: "Years Experience" },
  { value: "2,400+", label: "Sessions Completed" },
  { value: "98%", label: "Client Satisfaction" },
  { value: "6", label: "Specializations" },
];

export const betweenSessionFeatures = [
  "Book a session at your convenience",
  "Write reflective letters between sessions",
  "Stay connected with your therapist",
];
