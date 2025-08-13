export type Whitepaper = {
  slug: string;
  title: string;
  subtitle: string;
  cover: string;
  pdf: string;
  description: string;
  bulletPoints: string[];
  industries: string[];
  solutions: string[];
};

export const whitepapers: Record<string, Whitepaper> = {
  "industrial-iot-edge-guide": {
    slug: "industrial-iot-edge-guide",
    title: "Industrial IoT Edge Guide",
    subtitle: "Architectures, security and deployment patterns",
    cover: "/window.svg",
    pdf: "/whitepapers/industrial-iot-edge-guide.pdf",
    description:
      "Learn how to design secure, scalable Industrial IoT edge solutions with practical reference architectures and rollout strategies.",
    bulletPoints: [
      "Reference architectures for PLC to Cloud",
      "Security hardening checklist",
      "Migration playbook and KPIs",
    ],
    industries: ["Manufacturing", "Automotive", "Process"],
    solutions: ["Edge Computing", "Data Acquisition", "Security"],
  },
  "connectivity-best-practices": {
    slug: "connectivity-best-practices",
    title: "Connectivity Best Practices",
    subtitle: "Reliable power, networking and signal integrity",
    cover: "/globe.svg",
    pdf: "/whitepapers/connectivity-best-practices.pdf",
    description:
      "A practical guide to building robust connectivity layers for industrial environments, from cabinet to cloud.",
    bulletPoints: [
      "Power distribution patterns",
      "Network redundancy and monitoring",
      "EMC and signal integrity",
    ],
    industries: ["Manufacturing", "Energy"],
    solutions: ["Connectivity", "Power Distribution", "Networking"],
  },
};


