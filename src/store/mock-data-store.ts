import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface Policy {
  id: string;
  type: "motor" | "health" | "life" | "property";
  name: string;
  insurer: string;
  premium: number;
  coverage: number;
  status: "active" | "expired" | "pending" | "cancelled";
  startDate: string;
  endDate: string;
  customerId: string;
  agentId?: string;
}

export interface Claim {
  id: string;
  policyId: string;
  type: string;
  amount: number;
  status: "pending" | "approved" | "rejected" | "processing";
  submittedDate: string;
  description: string;
  documents: string[];
}

export interface Commission {
  id: string;
  agentId: string;
  policyId: string;
  amount: number;
  percentage: number;
  status: "pending" | "paid";
  date: string;
}

export interface Product {
  id: string;
  name: string;
  type: "motor" | "health" | "life" | "property";
  description: string;
  basePremium: number;
  coverage: number;
  features: string[];
  insurer: string;
}

interface MockDataState {
  policies: Policy[];
  claims: Claim[];
  commissions: Commission[];
  products: Product[];
  initializeMockData: () => void;
  addPolicy: (policy: Policy) => void;
  addClaim: (claim: Claim) => void;
  updateClaimStatus: (id: string, status: Claim["status"]) => void;
}

// Kinyarwanda names for mock data
const kinyarwandaNames = {
  customers: [
    "Mukamana Jean",
    "Uwimana Marie",
    "Niyonsaba Paul",
    "Mukamana Alice",
    "Nkurunziza David",
    "Mukamana Grace",
    "Uwimana Peter",
    "Niyonsaba Sarah",
  ],
  agents: [
    "Nkurunziza James",
    "Mukamana Rose",
    "Uwimana John",
    "Niyonsaba Esther",
  ],
  insurers: [
    "Rwanda Insurance",
    "Sanlam Rwanda",
    "UAP Insurance",
    "Jubilee Insurance",
  ],
};

const generateMockData = () => {
  const policies: Policy[] = [
    {
      id: "1",
      type: "motor",
      name: "Ubwishingizi bw'Imodoka",
      insurer: "Rwanda Insurance",
      premium: 150000,
      coverage: 5000000,
      status: "active",
      startDate: "2024-01-01",
      endDate: "2025-01-01",
      customerId: "1",
      agentId: "2",
    },
    {
      id: "2",
      type: "health",
      name: "Ubwishingizi bw'Ubuzima bw'Umuryango",
      insurer: "Sanlam Rwanda",
      premium: 25000,
      coverage: 2000000,
      status: "active",
      startDate: "2024-06-01",
      endDate: "2025-06-01",
      customerId: "1",
    },
    {
      id: "3",
      type: "life",
      name: "Ubwishingizi bw'Ubuzima",
      insurer: "UAP Insurance",
      premium: 50000,
      coverage: 10000000,
      status: "active",
      startDate: "2024-03-01",
      endDate: "2025-03-01",
      customerId: "1",
    },
  ];

  const claims: Claim[] = [
    {
      id: "1",
      policyId: "1",
      type: "Accident",
      amount: 500000,
      status: "approved",
      submittedDate: "2024-08-15",
      description: "Imodoka yanyuze mu nzira KG 30",
      documents: ["accident-report.pdf"],
    },
    {
      id: "2",
      policyId: "2",
      type: "Medical",
      amount: 200000,
      status: "pending",
      submittedDate: "2024-11-20",
      description: "Gukoresha serivisi z'ubuzima",
      documents: ["medical-bill.pdf"],
    },
  ];

  const commissions: Commission[] = [
    {
      id: "1",
      agentId: "2",
      policyId: "1",
      amount: 15000,
      percentage: 10,
      status: "paid",
      date: "2024-01-15",
    },
    {
      id: "2",
      agentId: "2",
      policyId: "2",
      amount: 2500,
      percentage: 10,
      status: "paid",
      date: "2024-06-15",
    },
  ];

  const products: Product[] = [
    {
      id: "1",
      name: "Ubwishingizi bw'Imodoka",
      type: "motor",
      description: "Ubwishingizi buuzuye bw'imyaka yose y'umuduga wawe",
      basePremium: 150000,
      coverage: 5000000,
      features: ["Ubwishingizi bw'abandi", "Ubwishingizi bw'ubujura", "Ubwishingizi bw'ingaruka"],
      insurer: "Rwanda Insurance",
    },
    {
      id: "2",
      name: "Ubwishingizi bw'Ubuzima bw'Umuryango",
      type: "health",
      description: "Ubwishingizi buuzuye bw'ubuzima bw'umuryango wawe",
      basePremium: 25000,
      coverage: 2000000,
      features: ["Serivisi z'ubuzima mu nzu", "Serivisi z'ubuzima hanze", "Ubwishingizi bw'urubyaro"],
      insurer: "Sanlam Rwanda",
    },
    {
      id: "3",
      name: "Ubwishingizi bw'Ubuzima",
      type: "life",
      description: "Ubwishingizi bw'ubuzima bw'umuntu",
      basePremium: 50000,
      coverage: 10000000,
      features: ["Ubwishingizi bw'ubuzima", "Inyungu z'ubuzima", "Ubwishingizi bw'urubyaro"],
      insurer: "UAP Insurance",
    },
    {
      id: "4",
      name: "Ubwishingizi bw'Ubwoba",
      type: "property",
      description: "Ubwishingizi bw'ubwoba bw'umudugudu",
      basePremium: 75000,
      coverage: 15000000,
      features: ["Ubwishingizi bw'ubwoba", "Ubwishingizi bw'umudugudu", "Ubwishingizi bw'ubwoba"],
      insurer: "Jubilee Insurance",
    },
  ];

  return { policies, claims, commissions, products };
};

export const useMockDataStore = create<MockDataState>()(
  persist(
    (set, get) => ({
      policies: [],
      claims: [],
      commissions: [],
      products: [],
      initializeMockData: () => {
        const data = generateMockData();
        set(data);
      },
      addPolicy: (policy) => {
        set((state) => ({
          policies: [...state.policies, policy],
        }));
      },
      addClaim: (claim) => {
        set((state) => ({
          claims: [...state.claims, claim],
        }));
      },
      updateClaimStatus: (id, status) => {
        set((state) => ({
          claims: state.claims.map((claim) =>
            claim.id === id ? { ...claim, status } : claim
          ),
        }));
      },
    }),
    {
      name: "bimalink-mock-data",
    }
  )
);

