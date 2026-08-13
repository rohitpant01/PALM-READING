import { ReactNode } from "react";
import { Heart, Briefcase, IndianRupee, Compass, HelpCircle, Mic, Video, MessageSquare, MapPin } from "lucide-react";

export interface ServiceContent {
  hero: {
    tagline: string;
    description: string;
    hook: string;
  };
  benefits: {
    title: string;
    description: string;
  }[];
  emotionalHook: {
    statements: string[];
    conclusion: string;
  };
}

export const servicesContent: Record<string, ServiceContent> = {
  "tarot-audio-call": {
    hero: {
      tagline: "Sometimes, you already know the answer. You just need clarity.",
      description: "A private voice reading to help you explore the questions, patterns, and possibilities currently on your mind — whether it's love, career, money, relationships, or a decision you're struggling to make.",
      hook: "Come with a question. Leave with a clearer perspective.",
    },
    benefits: [
      { title: "A private voice session", description: "A personal conversation focused purely on your situation without visual distractions." },
      { title: "A custom tarot spread", description: "Cards pulled live, specifically chosen to address your unique question." },
      { title: "Personal interpretation", description: "The reading is deeply connected to what you're actually experiencing." },
      { title: "Follow-up questions", description: "Use your session to explore what matters most to you." },
      { title: "A judgement-free space", description: "Come as you are. There are no 'silly' questions here." },
      { title: "Clarity to reflect on afterward", description: "The purpose isn't to dictate your path — it's to help you see it clearly." }
    ],
    emotionalHook: {
      statements: [
        "Thinking about someone you can't stop thinking about.",
        "Standing at a career crossroads.",
        "Wondering whether you're making the right decision.",
        "Feeling like something needs to change.",
        "Looking for reassurance before taking the next step."
      ],
      conclusion: "Whatever brought you here, you don't have to arrive with the perfect question. Just bring what's on your mind."
    }
  },
  "tarot-video-call": {
    hero: {
      tagline: "See the cards. Feel the connection. Find your clarity.",
      description: "A face-to-face virtual reading where you can watch the cards being pulled in real-time. We'll explore the questions, patterns, and possibilities currently on your mind together.",
      hook: "Experience the visual magic of tarot, from the comfort of your space.",
    },
    benefits: [
      { title: "A face-to-face session", description: "Connect deeply through video and watch your reading unfold in real-time." },
      { title: "Visual confirmation", description: "See the exact cards pulled for you and explore their imagery together." },
      { title: "Personal interpretation", description: "The reading is deeply connected to what you're actually experiencing." },
      { title: "Follow-up questions", description: "Use your session to explore what matters most to you interactively." },
      { title: "A judgement-free space", description: "Come as you are. There are no 'silly' questions here." },
      { title: "Clarity to reflect on afterward", description: "The purpose isn't to dictate your path — it's to help you see it clearly." }
    ],
    emotionalHook: {
      statements: [
        "Needing a deeper, more personal connection.",
        "Standing at a career crossroads.",
        "Wondering whether you're making the right decision.",
        "Feeling like something needs to change.",
        "Simply curious about what the cards may reveal when you see them."
      ],
      conclusion: "Whatever brought you here, you don't have to arrive with the perfect question. Just bring what's on your mind."
    }
  },
  "tarot-chat": {
    hero: {
      tagline: "Quiet clarity. Whenever and wherever you need it.",
      description: "A discreet, text-based reading perfect for when you need guidance but can't speak aloud. We'll explore the patterns and possibilities currently on your mind through thoughtful conversation.",
      hook: "Ask your question quietly. Receive profound perspective.",
    },
    benefits: [
      { title: "A private text session", description: "Discreet and accessible, perfect for busy days or quiet spaces." },
      { title: "Written record", description: "You can easily re-read and reflect on your reading later." },
      { title: "Personal interpretation", description: "The reading is deeply connected to what you're actually experiencing." },
      { title: "Thoughtful pacing", description: "Take your time to formulate your thoughts and follow-up questions." },
      { title: "A judgement-free space", description: "Come as you are. There are no 'silly' questions here." },
      { title: "Clarity to reflect on afterward", description: "The purpose isn't to dictate your path — it's to help you see it clearly." }
    ],
    emotionalHook: {
      statements: [
        "Thinking about someone you can't stop thinking about.",
        "Needing guidance but lacking a private space to talk.",
        "Wondering whether you're making the right decision.",
        "Feeling like something needs to change.",
        "Looking for reassurance before taking the next step."
      ],
      conclusion: "Whatever brought you here, you don't have to arrive with the perfect question. Just type what's on your mind."
    }
  },
  "in-person-reading": {
    hero: {
      tagline: "Step into the sacred space. Find your center.",
      description: "An immersive, in-person reading where you can physically interact with the cards and absorb the energy of a dedicated spiritual environment. We'll explore your questions together.",
      hook: "Cut the deck. Feel the energy. Leave with a clearer perspective.",
    },
    benefits: [
      { title: "An immersive experience", description: "Step away from the digital world into a calming, sacred environment." },
      { title: "Physical connection", description: "Shuffle and cut the deck yourself to infuse the cards with your energy." },
      { title: "Personal interpretation", description: "The reading is deeply connected to what you're actually experiencing." },
      { title: "Unhurried exploration", description: "Use your session to explore what matters most to you face-to-face." },
      { title: "A judgement-free space", description: "Come as you are. There are no 'silly' questions here." },
      { title: "Clarity to reflect on afterward", description: "The purpose isn't to dictate your path — it's to help you see it clearly." }
    ],
    emotionalHook: {
      statements: [
        "Seeking a grounding, physical experience away from screens.",
        "Standing at a major life or career crossroads.",
        "Wondering whether you're making the right decision.",
        "Feeling like something fundamental needs to change.",
        "Looking for a profound, tangible connection to your intuition."
      ],
      conclusion: "Whatever brought you here, you don't have to arrive with the perfect question. Just bring yourself."
    }
  },
  "default": {
    hero: {
      tagline: "Sometimes, you already know the answer. You just need clarity.",
      description: "A private session to help you explore the questions, patterns, and possibilities currently on your mind — whether it's love, career, money, relationships, or a decision you're struggling to make.",
      hook: "Come with a question. Leave with a clearer perspective.",
    },
    benefits: [
      { title: "A private session", description: "A personal conversation focused entirely on your situation." },
      { title: "A custom approach", description: "Methods and insights chosen specifically to address your unique question." },
      { title: "Personal interpretation", description: "The reading is deeply connected to what you're actually experiencing." },
      { title: "Follow-up questions", description: "Use your session to explore what matters most to you." },
      { title: "A judgement-free space", description: "Come as you are. There are no 'silly' questions here." },
      { title: "Clarity to reflect on afterward", description: "The purpose isn't to dictate your path — it's to help you see it clearly." }
    ],
    emotionalHook: {
      statements: [
        "Thinking about someone you can't stop thinking about.",
        "Standing at a career crossroads.",
        "Wondering whether you're making the right decision.",
        "Feeling like something needs to change.",
        "Looking for reassurance before taking the next step."
      ],
      conclusion: "Whatever brought you here, you don't have to arrive with the perfect question. Just bring what's on your mind."
    }
  }
};

export const universalReasons = [
  {
    icon: <Heart className="w-6 h-6 text-[#C7A66A]" />,
    title: "Love & Relationships",
    description: "Wondering where a relationship is heading, what someone may be feeling, or whether it's time to move forward?"
  },
  {
    icon: <Briefcase className="w-6 h-6 text-[#C7A66A]" />,
    title: "Career & Work",
    description: "At a crossroads? Thinking about changing jobs, starting something new, or wondering which direction feels right?"
  },
  {
    icon: <IndianRupee className="w-6 h-6 text-[#C7A66A]" />,
    title: "Money & Opportunities",
    description: "Looking for perspective around financial decisions, opportunities, or the next chapter of your professional life?"
  },
  {
    icon: <Compass className="w-6 h-6 text-[#C7A66A]" />,
    title: "Life Direction",
    description: "Feeling stuck, confused, or simply unsure about what comes next?"
  },
  {
    icon: <HelpCircle className="w-6 h-6 text-[#C7A66A]" />,
    title: "A Specific Question",
    description: "Sometimes there's just one thing you can't stop thinking about. Bring that question with you."
  }
];

export const universalFaqs = [
  {
    question: "Is this a prediction of my future?",
    answer: "Readings are best viewed as a tool for reflection and guidance rather than a guaranteed prediction of future events."
  },
  {
    question: "What can I ask about?",
    answer: "You can bring questions about relationships, career, personal decisions, life direction, or anything else you'd like to explore."
  },
  {
    question: "What if I don't have a specific question?",
    answer: "That's completely okay. You can simply share what's been on your mind and allow the reading to develop from there."
  },
  {
    question: "Can I ask follow-up questions?",
    answer: "Yes. Your session is conversational, so you can use your time to explore what matters most to you."
  },
  {
    question: "Is my reading private?",
    answer: "Yes. Your session is intended to be a strictly private and personal experience."
  },
  {
    question: "Which session should I choose?",
    answer: "If you have one focused question, start with 10 minutes. If you want to explore a situation more deeply, 20–30 minutes is better. Choose 1 hour if you have multiple questions or want an unhurried session."
  }
];
