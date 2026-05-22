export interface SitemapNode {
  id: string;
  title: string;
  purpose: string;
  keyElements: string[];
  conversionAction: string;
  difficulty: "Easy" | "Medium" | "Hard";
}

export interface UserJourneyStep {
  stage: string;
  userThoughts: string;
  sabayPosAction: string;
  leakageProtection: string; // What converts them here
}

export interface CopywritingGuide {
  section: string;
  originalGoal: string;
  headline: string;
  subheadline: string;
  ctaText: string;
  customerBenefits: string[];
  psychologicalTriggers: string[];
}

export interface DemoLead {
  id: string;
  businessName: string;
  ownerName: string;
  phoneNumber: string;
  businessType: "restaurant" | "retail" | "other";
  province: string;
  source: string;
  timestamp: string;
  status: "new" | "contacted" | "scheduled";
}
