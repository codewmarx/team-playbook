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
          "Confirm your laptop, monitor, and desk are ready before your first meeting.",
      },
      {
        id: "meet-team",
        title: "Meet your manager and immediate team",
        description: "Book short intro calls and note who owns what.",
      },
      {
        id: "complete-forms",
        title: "Complete your onboarding forms",
        description: "Submit your payroll, benefits, and policy forms.",
      },
      {
        id: "set-first-goals",
        title: "Set your goals for the first week",
        description:
          "Choose a few outcomes for the week and share them with your manager.",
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
        title: "Check your role's tool list",
        description:
          "Note each tool and the access level your role needs.",
      },
      {
        id: "submit-access-request",
        title: "Submit an access request to IT",
        description: "Include the systems and permission level you need.",
      },
      {
        id: "set-up-accounts",
        title: "Set up your accounts and security settings",
        description:
          "Turn on multi-factor authentication and store your recovery codes safely.",
      },
      {
        id: "confirm-access",
        title: "Confirm you can access your team workspace",
        description: "Try your main tools and report anything that is still locked.",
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
        description:
          "Check that required reviewers have approved and no comments are unresolved.",
      },
      {
        id: "check-tests",
        title: "Check that automated tests have passed",
        description:
          "Confirm the latest commit has a passing run, not an earlier one.",
      },
      {
        id: "merge-release",
        title: "Merge the change into the release branch",
        description: "Merge and confirm the release build starts.",
      },
      {
        id: "monitor-deploy",
        title: "Monitor the deployment",
        description: "Watch logs and error rates until the release is stable.",
      },
      {
        id: "verify-production",
        title: "Verify the change in production",
        description:
          "Confirm the key user path works and logs and error rates are normal.",
      },
      {
        id: "share-release",
        title: "Share the release update with your team",
        description:
          "Include what changed, who is affected, and when it went live.",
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
        title: "Build the incident timeline",
        description:
          "Pull alerts, chat history, and deployment records into one place.",
      },
      {
        id: "invite-review",
        title: "Invite the people involved to a review",
        description:
          "Include responders and anyone affected by the incident.",
      },
      {
        id: "document-impact",
        title: "Document what happened and its impact",
        description:
          "Note the duration, affected customers, and business impact.",
      },
      {
        id: "identify-factors",
        title: "Identify contributing factors without assigning blame",
        description: "Focus on systems and process, not individuals.",
      },
      {
        id: "agree-actions",
        title: "Agree on owners and follow-up actions",
        description: "Give every action an owner and a due date.",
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
        description:
          "Add topics in advance so both sides can contribute.",
      },
      {
        id: "check-in",
        title: "Ask how things are going and what support is needed",
        description:
          "Start with workload and wellbeing, not status updates.",
      },
      {
        id: "discuss-priorities",
        title: "Review priorities and current blockers",
        description:
          "Cover progress, risks, and anything blocking the week ahead.",
      },
      {
        id: "share-feedback",
        title: "Share feedback and agree on next steps",
        description: "Be specific and agree on concrete next steps.",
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
        title: "Check your remaining time off",
        description:
          "Review your allowance in the HR system before you pick dates.",
      },
      {
        id: "talk-manager",
        title: "Talk through your dates with your manager",
        description:
          "Confirm coverage and timing before you submit the request.",
      },
      {
        id: "submit-time-off-request",
        title: "Submit your request in the HR system",
        description:
          "Include dates, coverage, and any approvals your team requires.",
      },
      {
        id: "update-calendar",
        title: "Add your approved time off to the team calendar",
        description:
          "Mark the dates as out of office and name a backup contact.",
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
        description:
          "Record the reason category so refund reporting stays accurate.",
      },
      {
        id: "process-refund",
        title: "Process the refund in billing",
        description:
          "Issue the full or approved partial amount, then note the confirmation number.",
      },
      {
        id: "update-ticket",
        title: "Log the refund in the ticket",
        description:
          "Include the amount, refund ID, and outcome.",
      },
      {
        id: "close-loop",
        title: "Confirm the outcome with the customer",
        description:
          "Send the resolution, amount, and expected timeline.",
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
        title: "Confirm the issue's severity",
        description:
          "Compare the issue with the severity levels before escalating.",
      },
      {
        id: "gather-context",
        title: "Collect the account and ticket details",
        description:
          "Note the environment, reproduction steps, and customer impact.",
      },
      {
        id: "notify-contact",
        title: "Notify the on-call escalation contact",
        description:
          "Link the ticket and summarize the impact in the alert.",
      },
      {
        id: "inform-customer",
        title: "Send the customer an update",
        description:
          "Explain what happens next and when they will hear from you.",
      },
      {
        id: "document-outcome",
        title: "Log the resolution and follow-up",
        description:
          "Record the outcome and any remaining actions in the ticket.",
      },
    ],
  },
];
