export const SOP_CATEGORIES = [
  "Onboarding",
  "Engineering",
  "People & Culture",
  "Customer Support",
];

export const sops = [
  {
    id: "onboarding-first-week",
    title: "Set up your first week",
    summary:
      "Get settled in, meet your team, and make your first week a great one.",
    category: "Onboarding",
    owner: "People Team",
    updated: "Nov 12, 2026",
    estimatedMinutes: 30,
    tags: ["onboarding", "new hire", "first week", "setup"],
    steps: [
      {
        id: "review-welcome",
        title: "Review your welcome email and first-week schedule",
        description:
          "Note your start date, your onboarding buddy, and any sessions already booked.",
      },
      {
        id: "set-up-workspace",
        title: "Set up your workspace and equipment",
        description:
          "Confirm your laptop, monitor, and accounts are ready before your first meeting.",
      },
      {
        id: "meet-team",
        title: "Meet your manager and immediate team",
        description: "Book short intro calls and note who owns what.",
      },
      {
        id: "complete-forms",
        title: "Complete your onboarding forms",
      },
      {
        id: "set-first-goals",
        title: "Set your goals for the first week",
      },
    ],
  },
  {
    id: "onboarding-team-tools",
    title: "Request access to team tools",
    summary:
      "Get access to the tools and accounts you need to do your best work.",
    category: "Onboarding",
    owner: "IT Team",
    updated: "Nov 9, 2026",
    estimatedMinutes: 15,
    tags: ["onboarding", "access", "accounts", "it"],
    steps: [
      {
        id: "review-tools",
        title: "Review the tools required for your role",
      },
      {
        id: "submit-request",
        title: "Submit an access request to IT",
        description: "Include the systems and permission level you need.",
      },
      {
        id: "set-up-accounts",
        title: "Set up your accounts and security settings",
      },
      {
        id: "confirm-access",
        title: "Confirm you can access your team workspace",
      },
    ],
  },
  {
    id: "engineering-production",
    title: "Ship a change to production",
    summary:
      "Take a change from approved pull request to a confident production release.",
    category: "Engineering",
    owner: "Platform Engineering",
    updated: "Nov 20, 2026",
    estimatedMinutes: 25,
    tags: ["engineering", "deploy", "release", "production"],
    steps: [
      {
        id: "confirm-approval",
        title: "Confirm your pull request is approved",
      },
      {
        id: "check-tests",
        title: "Check that automated tests have passed",
      },
      {
        id: "merge-release",
        title: "Merge the change into the release branch",
      },
      {
        id: "monitor-deploy",
        title: "Monitor the deployment",
        description: "Watch logs and error rates until the release is stable.",
      },
      {
        id: "verify-production",
        title: "Verify the change in production",
      },
      {
        id: "share-release",
        title: "Share the release update with your team",
      },
    ],
  },
  {
    id: "engineering-postmortem",
    title: "Run an incident postmortem",
    summary:
      "Turn an incident into shared learning and actionable improvements.",
    category: "Engineering",
    owner: "Reliability",
    updated: "Nov 12, 2026",
    estimatedMinutes: 45,
    tags: ["engineering", "incident", "postmortem", "reliability"],
    steps: [
      {
        id: "gather-timeline",
        title: "Gather the incident timeline and context",
      },
      {
        id: "invite-review",
        title: "Invite the people involved to a review",
      },
      {
        id: "document-impact",
        title: "Document what happened and its impact",
      },
      {
        id: "identify-factors",
        title: "Identify contributing factors without assigning blame",
        description: "Focus on systems and process, not individuals.",
      },
      {
        id: "agree-actions",
        title: "Agree on owners and follow-up actions",
      },
    ],
  },
  {
    id: "people-one-on-one",
    title: "Run a weekly one-on-one",
    summary: "Make space for meaningful conversations, feedback, and support.",
    category: "People & Culture",
    owner: "People Team",
    updated: "Nov 7, 2026",
    estimatedMinutes: 30,
    tags: ["people", "one-on-one", "feedback", "management"],
    steps: [
      {
        id: "prepare-agenda",
        title: "Prepare a shared agenda",
        description: "Add topics in advance so both sides can prepare.",
      },
      {
        id: "check-in",
        title: "Check in on how things are going",
      },
      {
        id: "discuss-priorities",
        title: "Discuss priorities and any blockers",
      },
      {
        id: "share-feedback",
        title: "Share feedback and agree on next steps",
      },
    ],
  },
  {
    id: "people-time-off",
    title: "Request time off",
    summary: "Plan your time away and make sure your team has what it needs.",
    category: "People & Culture",
    owner: "People Team",
    updated: "Oct 28, 2026",
    estimatedMinutes: 10,
    tags: ["people", "time off", "leave", "calendar"],
    steps: [
      {
        id: "check-balance",
        title: "Check your available time-off balance",
      },
      {
        id: "talk-manager",
        title: "Talk through your dates with your manager",
      },
      {
        id: "submit-request",
        title: "Submit your request in the people system",
      },
      {
        id: "update-calendar",
        title: "Add your approved time away to the team calendar",
      },
    ],
  },
  {
    id: "support-refund",
    title: "Resolve a refund request",
    summary:
      "Handle refund requests with care, clarity, and a consistent process.",
    category: "Customer Support",
    owner: "Customer Experience",
    updated: "Nov 22, 2026",
    estimatedMinutes: 15,
    tags: ["support", "refund", "billing", "customer"],
    steps: [
      {
        id: "verify-order",
        title: "Verify the order and purchase date",
        description: "Check the order ID, purchase date, and refund window.",
      },
      {
        id: "confirm-reason",
        title: "Confirm the customer's reason",
      },
      {
        id: "process-refund",
        title: "Process the refund in billing",
      },
      {
        id: "update-ticket",
        title: "Update the ticket",
        description: "Record the refund ID and outcome.",
      },
      {
        id: "close-loop",
        title: "Close the loop with the customer",
      },
    ],
  },
  {
    id: "support-critical-ticket",
    title: "Escalate a critical ticket",
    summary:
      "Get urgent customer issues to the right people quickly and clearly.",
    category: "Customer Support",
    owner: "Support Operations",
    updated: "Nov 16, 2026",
    estimatedMinutes: 20,
    tags: ["support", "escalation", "ticket", "urgent"],
    steps: [
      {
        id: "assess-issue",
        title: "Assess the issue and its urgency",
      },
      {
        id: "gather-context",
        title: "Gather the customer and ticket context",
      },
      {
        id: "notify-contact",
        title: "Notify the appropriate escalation contact",
      },
      {
        id: "inform-customer",
        title: "Keep the customer informed",
      },
      {
        id: "document-outcome",
        title: "Document the outcome and follow up",
      },
    ],
  },
];
