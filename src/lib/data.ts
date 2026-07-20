import type { Resource, AfyanaEpisode } from "./types";

export const resources: Resource[] = [
  {
    id: "r1",
    title: "Understanding Anxiety: A Gentle Guide",
    description: "Learn what anxiety really is and discover compassionate ways to manage it in daily life.",
    type: "article",
    category: "Anxiety",
    recommended: true,
  },
  {
    id: "r2",
    title: "5-Minute Grounding Meditation",
    description: "A short guided meditation to help you return to the present moment when feeling overwhelmed.",
    type: "video",
    category: "Mindfulness",
    duration: "5 min",
    recommended: true,
  },
  {
    id: "r3",
    title: "Building Healthy Boundaries",
    description: "A comprehensive guide to setting and maintaining boundaries in relationships.",
    type: "guide",
    category: "Relationships",
    recommended: true,
  },
  {
    id: "r4",
    title: "Post-Session Reflection Journal",
    description: "Guided prompts to process your therapy session and track your emotional growth.",
    type: "follow-up",
    category: "Self-Reflection",
  },
  {
    id: "r5",
    title: "Sleep & Mental Wellness",
    description: "How quality sleep impacts your emotional health and practical tips for better rest.",
    type: "article",
    category: "Wellness",
  },
  {
    id: "r6",
    title: "Breathing Techniques for Calm",
    description: "Learn box breathing and 4-7-8 techniques for immediate stress relief.",
    type: "video",
    category: "Mindfulness",
    duration: "8 min",
  },
  {
    id: "r7",
    title: "Navigating Grief with Grace",
    description: "A therapist-recommended guide for understanding and moving through loss.",
    type: "guide",
    category: "Grief",
    recommended: true,
  },
  {
    id: "r8",
    title: "Your First Week After Therapy",
    description: "What to expect and how to integrate insights from your first session.",
    type: "follow-up",
    category: "Getting Started",
  },
];

export const afyanaEpisodes: AfyanaEpisode[] = [
  {
    id: "ep1",
    title: "Meet Afyana",
    subtitle: "A little light in a big world",
    lesson: "Everyone has feelings — big ones and small ones. And every feeling is okay.",
    panels: [
      { caption: "Hi! I'm Afyana. I love watching clouds and feeling all my feelings.", mood: "happy" },
      { caption: "Sometimes I feel happy like sunshine...", mood: "happy" },
      { caption: "...and sometimes I feel sad like rain.", mood: "sad" },
      { caption: "But you know what? Both feelings are okay. They come and go, just like weather.", mood: "calm" },
      { caption: "When I'm sad, I tell someone I trust. That helps the rain feel lighter.", mood: "hopeful" },
    ],
  },
  {
    id: "ep2",
    title: "The Worry Cloud",
    subtitle: "Learning to let worries float by",
    lesson: "Worries are like clouds — they pass if we don't hold onto them too tightly.",
    panels: [
      { caption: "One day, Afyana noticed a big grey cloud following her.", mood: "worried" },
      { caption: "'What if I can't do it? What if something bad happens?' the cloud whispered.", mood: "worried" },
      { caption: "Afyana's friend Luna said: 'Clouds always pass. You don't have to carry them.'", mood: "calm" },
      { caption: "Afyana took a deep breath. She watched the cloud float away.", mood: "peaceful" },
      { caption: "The sky was blue again. And Afyana smiled.", mood: "happy" },
    ],
  },
  {
    id: "ep3",
    title: "The Kindness Garden",
    subtitle: "Growing compassion for yourself and others",
    lesson: "Kindness is like a seed — the more you water it, the more it grows.",
    panels: [
      { caption: "Afyana planted a garden of kindness in her heart.", mood: "happy" },
      { caption: "First, she was kind to a little bird with a hurt wing.", mood: "caring" },
      { caption: "Then she was kind to her friend who was having a hard day.", mood: "caring" },
      { caption: "Finally, she was kind to herself when she made a mistake.", mood: "peaceful" },
      { caption: "And the garden bloomed with the most beautiful flowers.", mood: "joyful" },
    ],
  },
];

export const testimonials = [
  {
    name: "Emily R.",
    text: "Avalokanam gave me a safe space I didn't know I needed. Dr. Sarah's approach is gentle yet transformative.",
    rating: 5,
  },
  {
    name: "James & Maria K.",
    text: "Couples therapy here saved our relationship. The booking process was seamless and the environment feels truly caring.",
    rating: 5,
  },
  {
    name: "Priya S.",
    text: "The reflective space and resources have been invaluable between sessions. It feels like a warm hug online.",
    rating: 5,
  },
];

export const faqs = [
  {
    question: "How do I book my first session?",
    answer: "You can book directly through our calendar, fill out the client intake form, or send us a message. We'll guide you through every step.",
  },
  {
    question: "What happens after I book?",
    answer: "Your therapist will review your request. Once approved, you'll receive a consent form, payment link, and session confirmation via email.",
  },
  {
    question: "Are online sessions available?",
    answer: "Yes! We offer secure video sessions that are just as effective and personal as in-person visits.",
  },
  {
    question: "How much does a session cost?",
    answer: "Individual sessions start at $110 (online) to $120 (in-person). Couples and family sessions have different rates. Payment is collected after therapist approval.",
  },
  {
    question: "Is my information kept confidential?",
    answer: "Absolutely. We follow strict confidentiality standards. Your privacy and emotional safety are our highest priorities.",
  },
  {
    question: "What is the Reflective Space?",
    answer: "It's a safe digital journal where therapists share healing letters and clients can write their own reflections. It's available after your first confirmed session.",
  },
];
