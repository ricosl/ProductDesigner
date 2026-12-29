export type CaseStudyDetail = {
  slug: string;
  title: string;
  eyebrow: string;
  description: string;
  summary: string;
  summaryNote?: string;
  notionUrl: string;
  marketplaceUrl?: string;
};

export const caseStudyDetails: CaseStudyDetail[] = [
  {
    slug: "instagram",
    title: "Instagram Stories",
    eyebrow: "Making story sharing more transparent",
    description:
      "A product design case study about making Instagram story sharing controls and audience expectations easier to understand.",
    summary:
      "Sharing a story should feel immediate, but the surrounding privacy and audience decisions can create uncertainty. This project explored how Instagram could make the story-sharing experience more transparent without adding friction to a behavior people complete quickly and frequently. My role focused on product design: understanding the existing flow, identifying moments where audience expectations could break down, and translating those findings into clearer interaction patterns. I mapped the end-to-end sharing journey, reviewed the language and visual hierarchy used at key decision points, and developed concepts that surfaced important context at the moment it was useful. The approach balanced speed with confidence by keeping primary actions familiar while making audience, destination, and sharing-state information easier to scan. Prototypes helped test whether the added cues clarified the experience without making it feel heavier. The resulting direction created a more understandable model for sharing, gave people stronger feedback about what would happen next, and established reusable patterns for communicating privacy-sensitive states. The work demonstrates how small interface decisions can make a high-frequency social action feel more trustworthy and intentional.",
    notionUrl:
      "https://app.notion.com/p/ricolavender/Instagram-Stories-8f561c85b2eb8205b73d01acdf69b733?source=copy_link",
  },
  {
    slug: "progress-residential",
    title: "Progress Residential",
    eyebrow: "Improving rental conversion through pricing transparency",
    description:
      "A product design case study about reducing uncertainty in the Progress Residential rental journey through clearer pricing.",
    summary:
      "Renting a home is already a high-consideration decision, and unclear costs can cause prospective residents to hesitate or leave the process. This project focused on improving pricing transparency across the Progress Residential discovery and application journey. My role centered on product design and experience strategy, connecting business conversion goals with the questions renters need answered before they can move forward confidently. I reviewed the existing funnel, identified where fees and monthly costs appeared too late or without enough context, and organized the information around the decisions people were actually making. The design approach used clearer content hierarchy, progressive disclosure, and consistent cost summaries so renters could understand the financial picture without sorting through disconnected details. I explored multiple layouts, created end-to-end prototypes, and used feedback to refine terminology, emphasis, and timing. The resulting direction made pricing information easier to find and compare while preserving a focused path toward application. It reduced avoidable uncertainty, gave internal teams a shared framework for presenting costs, and created a stronger foundation for improving qualified conversion without relying on surprise or ambiguity.",
    notionUrl:
      "https://app.notion.com/p/ricolavender/Progress-Residential-15261c85b2eb820e854b812cfbd7a446?source=copy_link",
  },
  {
    slug: "ox-for-zoom",
    title: "OX for Zoom",
    eyebrow: "Reducing meeting fatigue with AI",
    description:
      "A product design case study exploring how an AI assistant could reduce meeting fatigue and make follow-up work more manageable.",
    summary:
      "Video meetings create a second layer of work: staying present while capturing decisions, tracking follow-ups, and remembering context after the call ends. OX for Zoom is an AI app in the Zoom marketplace, designed to reduce that cognitive load without becoming another distracting participant. My role was to shape the product experience from early concept through launch, including the assistant's behavior, information hierarchy, and relationship to the familiar Zoom interface. I examined common meeting workflows, separated real-time needs from post-meeting needs, and mapped the moments where automation could be useful without taking control away from the user. The design approach emphasized quiet assistance: concise prompts, clear system status, privacy-aware controls, and summaries organized around decisions and next actions. I developed flows for setup, in-meeting support, and review, then refined how the assistant explained what it was doing and why. The result turned a broad AI idea into a shipped product. It gave the team a shared model for responsible assistance and demonstrated how meeting support could feel useful, understandable, and less mentally demanding.",
    summaryNote:
      "OX runs inside live Zoom calls, so the shipped product is hard to show outside a meeting. I use a prototype to recreate the experience.",
    notionUrl:
      "https://app.notion.com/p/ricolavender/Ox-Zoom-AI-App-32d61c85b2eb80ba8591e1358afd15ed?source=copy_link",
    marketplaceUrl: "https://marketplace.zoom.us/apps/uoUwXOSzRGe2o7JhtpgpTw",
  },
  {
    slug: "feel-free-connections",
    title: "Feel Free Connections",
    eyebrow: "Turning customer visits into loyalty",
    description:
      "A product design case study about helping local businesses turn in-person customer visits into lasting relationships.",
    summary:
      "Local businesses often build strong in-person relationships but have limited ways to continue those connections after a customer leaves. Feel Free Connections explored a lightweight loyalty experience that could bridge physical visits and ongoing engagement without requiring a complicated rewards program. My role covered product strategy and end-to-end experience design, from defining the value exchange to shaping the customer and business-facing interactions. I mapped the visit journey, identified the moment where joining needed to feel natural, and considered what information customers would reasonably share in return for relevant benefits. The approach prioritized a quick entry point, plain-language consent, and a flexible connection model that businesses could adapt to their own service. I created flows for discovery, enrollment, confirmation, and return engagement, then used prototypes to simplify steps and clarify expectations. The resulting concept gave businesses a more intentional way to recognize returning customers while giving customers control over the relationship. It established a practical foundation for loyalty built around useful communication and repeat visits rather than points alone, and it translated an open-ended business idea into a focused experience that could be evaluated and developed.",
    notionUrl:
      "https://app.notion.com/p/ricolavender/Feel-Free-Turning-Customer-Visits-into-Loyalty-c4061c85b2eb82bfbdd50150c1022dc1?source=copy_link",
  },
];

export function getCaseStudyDetail(slug: string | undefined) {
  return caseStudyDetails.find((study) => study.slug === slug);
}
