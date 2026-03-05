export const CANDIDATE_HEADERS = [
    { label: "Name", key: "name" },
    { label: "Email", key: "email" },
    { label: "Company Name", key: "company_name" },
    { label: "Role", key: "role" },
    { label: "Actions", key: "actions" },
] as const;

export const COMPANY_HEADERS = [
    { label: "Name", key: "name" },
    { label: "Email", key: "email" },
    { label: "Company Name", key: "company_name" },
    { label: "Subscription", key: "subscription" },
    { label: "Expiry", key: "expiry" },
    { label: "Interviews", key: "interviews_count" },
    { label: "Role", key: "role" },
    { label: "Actions", key: "actions" },
] as const;

export const AdminDsTabs = {
    CANDIDATE: "Candidate",
    COMPANY: "Company",
} as const;
