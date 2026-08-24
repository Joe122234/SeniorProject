"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

interface CompanyNode {
  id: string;
  label: string;
  x: number;
  y: number;
  lawTitle: string;
  lawDescription: string;
  lawDetails: string[];
}

const companyNodes: CompanyNode[] = [
  {
    id: "shareholders",
    label: "SHAREHOLDERS",
    x: 50, y: 5,
    lawTitle: "Corporate Ownership Law",
    lawDescription: "Governs ownership structure, share transfers, and shareholder rights.",
    lawDetails: [
      "Shareholder agreements define rights and obligations",
      "Minority shareholder protections vary by country",
      "Foreign ownership restrictions apply in some ASEAN states",
      "Vesting schedules protect founders",
    ],
  },
  {
    id: "board",
    label: "BOARD OF DIRECTORS",
    x: 50, y: 25,
    lawTitle: "Corporate Governance Law",
    lawDescription: "Directors have fiduciary duties to the company and its shareholders.",
    lawDetails: [
      "Directors must act in the company's best interest",
      "Duty of care and duty of loyalty",
      "Board composition requirements vary by jurisdiction",
      "Independent director requirements for listed companies",
    ],
  },
  {
    id: "ceo",
    label: "CEO / MANAGEMENT",
    x: 50, y: 45,
    lawTitle: "Employment & Agency Law",
    lawDescription: "Executive employment relationships and authority delegation.",
    lawDetails: [
      "Employment contracts define authority and compensation",
      "Agency law governs who can bind the company",
      "Executive non-compete clauses may be enforceable",
      "Personal liability for wrongful acts",
    ],
  },
  {
    id: "employees",
    label: "EMPLOYEES",
    x: 20, y: 70,
    lawTitle: "Employment Law",
    lawDescription: "Governs the relationship between employer and employee.",
    lawDetails: [
      "Minimum wage, working hours, and overtime rules",
      "Social security and benefits contributions",
      "Termination and severance requirements",
      "Workplace safety and health standards",
      "Anti-discrimination protections",
    ],
  },
  {
    id: "products",
    label: "PRODUCTS / SERVICES",
    x: 50, y: 70,
    lawTitle: "Intellectual Property & Consumer Law",
    lawDescription: "Protects creations and ensures fair dealing with customers.",
    lawDetails: [
      "Trademark protection for brand and logos",
      "Patent protection for inventions",
      "Copyright for software and content",
      "Consumer protection against defective products",
      "Warranty and liability requirements",
    ],
  },
  {
    id: "customers",
    label: "CUSTOMERS",
    x: 80, y: 70,
    lawTitle: "Data Protection & Consumer Rights",
    lawDescription: "Protects customer data and ensures fair business practices.",
    lawDetails: [
      "Consent required for data collection",
      "Right to access and delete personal data",
      "Clear terms of service required",
      "Fair pricing and advertising standards",
      "Dispute resolution mechanisms",
    ],
  },
  {
    id: "government",
    label: "GOVERNMENT",
    x: 50, y: 92,
    lawTitle: "Regulatory & Tax Law",
    lawDescription: "Companies must comply with registration, tax, and regulatory requirements.",
    lawDetails: [
      "Business registration and licensing",
      "Corporate tax obligations",
      "Annual filing requirements",
      "Industry-specific regulations",
      "Environmental and social compliance",
    ],
  },
];

export default function CorporateStructure() {
  const [selectedNode, setSelectedNode] = useState<CompanyNode | null>(null);

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="font-[family-name:var(--font-display)] text-3xl font-bold text-ink">
        Corporate Structure Explorer
      </h1>
      <p className="mt-2 text-sm text-muted">
        Click any part of the company to see what law applies.
      </p>

      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        {/* Company diagram */}
        <div className="border border-border p-6">
          <svg viewBox="0 0 100 100" className="w-full">
            {/* Connecting lines */}
            <line x1="50" y1="12" x2="50" y2="22" stroke="#D1D5DB" strokeWidth="0.5" />
            <line x1="50" y1="32" x2="50" y2="42" stroke="#D1D5DB" strokeWidth="0.5" />
            <line x1="50" y1="52" x2="20" y2="67" stroke="#D1D5DB" strokeWidth="0.5" />
            <line x1="50" y1="52" x2="50" y2="67" stroke="#D1D5DB" strokeWidth="0.5" />
            <line x1="50" y1="52" x2="80" y2="67" stroke="#D1D5DB" strokeWidth="0.5" />
            <line x1="20" y1="77" x2="50" y2="89" stroke="#D1D5DB" strokeWidth="0.5" />
            <line x1="50" y1="77" x2="50" y2="89" stroke="#D1D5DB" strokeWidth="0.5" />
            <line x1="80" y1="77" x2="50" y2="89" stroke="#D1D5DB" strokeWidth="0.5" />

            {/* Nodes */}
            {companyNodes.map((node) => (
              <g
                key={node.id}
                onClick={() => setSelectedNode(node)}
                className="cursor-pointer"
              >
                <rect
                  x={node.x - 18}
                  y={node.y}
                  width="36"
                  height="7"
                  fill={selectedNode?.id === node.id ? "#000022" : "#FBFBFB"}
                  stroke="#000022"
                  strokeWidth="0.5"
                />
                <text
                  x={node.x}
                  y={node.y + 4.5}
                  textAnchor="middle"
                  fill={selectedNode?.id === node.id ? "#FBFBFB" : "#000022"}
                  fontSize="2.5"
                  fontFamily="IBM Plex Sans"
                  fontWeight="600"
                >
                  {node.label}
                </text>
              </g>
            ))}
          </svg>
        </div>

        {/* Law details */}
        <div>
          {selectedNode ? (
            <div className="border border-border p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                {selectedNode.label}
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-display)] text-xl font-bold text-ink">
                {selectedNode.lawTitle}
              </h2>
              <p className="mt-2 text-sm text-muted">
                {selectedNode.lawDescription}
              </p>
              <ul className="mt-4 space-y-2">
                {selectedNode.lawDetails.map((detail, i) => (
                  <li key={i} className="flex gap-2 text-xs text-muted">
                    <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 bg-accent" />
                    {detail}
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <div className="border border-dashed border-border p-6 text-center">
              <p className="text-sm text-muted">
                Click any part of the company diagram to see what law applies.
              </p>
            </div>
          )}

          {/* Quick reference */}
          <div className="mt-6 border border-border p-4">
            <h3 className="text-xs font-semibold text-ink">Quick Reference</h3>
            <div className="mt-2 space-y-1">
              {[
                { area: "Formation", law: "Companies Act / Corporate Law" },
                { area: "Governance", law: "Board duties, fiduciary obligations" },
                { area: "Employment", law: "Labour Code / Employment Act" },
                { area: "IP", law: "Trademark, Patent, Copyright laws" },
                { area: "Data", law: "PDPA / Data Protection Act" },
                { area: "Tax", law: "Corporate Income Tax, GST/VAT" },
              ].map((ref) => (
                <div key={ref.area} className="flex justify-between text-[10px]">
                  <span className="font-semibold text-ink">{ref.area}</span>
                  <span className="text-muted">{ref.law}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
