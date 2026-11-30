"use client";

import Link from "next/link";
import { useState, type CSSProperties } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Check,
  ChevronDown,
  Circle,
  Clock3,
  Gauge,
  Layers3,
  LayoutGrid,
  Plus,
  RotateCcw,
  Search,
  ShieldCheck,
  Users,
  Workflow,
} from "lucide-react";
import styles from "./product-lab.module.css";

const applications = [
  {
    title: "SaaS platforms",
    sub: "Build your next digital product",
    icon: Layers3,
    brand: "Orbit workspace",
    label: "Subscriptions",
    description:
      "Launch a focused MVP or a full-featured subscription product with onboarding, workspaces and account management.",
    features: [
      "Multi-tenant workspaces",
      "Plans & billing integrations",
      "User onboarding & roles",
    ],
    columns: ["Workspace", "Plan", "Status"],
    rows: [
      ["North Studio", "Pro", "Active"],
      ["Forma Labs", "Starter", "Review"],
      ["Bright Works", "Pro", "Active"],
      ["Studio Seven", "Starter", "Pending"],
    ],
    action: "Add workspace",
    newRow: ["New workspace", "Starter", "Pending"],
    color: "#9bbcff",
    bars: [35, 49, 43, 65, 58, 78, 71, 91],
  },
  {
    title: "Business dashboards",
    sub: "Make your data useful",
    icon: BarChart3,
    brand: "Atlas operations",
    label: "Reporting",
    description:
      "Connect business information and everyday operations into a single, clear interface built around your team.",
    features: [
      "Reporting & interactive charts",
      "Workflow management",
      "Role-based dashboards",
    ],
    columns: ["Task", "Team", "Status"],
    rows: [
      ["Monthly report", "Finance", "Active"],
      ["Stock review", "Operations", "Review"],
      ["Client follow-up", "Sales", "Pending"],
      ["Data validation", "Analytics", "Active"],
    ],
    action: "Add task",
    newRow: ["New task", "Operations", "Pending"],
    color: "#bce8bd",
    bars: [26, 39, 58, 44, 68, 79, 73, 88],
  },
  {
    title: "Customer portals",
    sub: "A better self-service experience",
    icon: Users,
    brand: "Connect portal",
    label: "Requests",
    description:
      "Give customers, partners or members a secure place to manage information, track requests and access relevant services.",
    features: [
      "Account & profile management",
      "Requests and notifications",
      "Role-based access",
    ],
    columns: ["Request", "Category", "Status"],
    rows: [
      ["Account update", "Profile", "Active"],
      ["Invoice request", "Billing", "Review"],
      ["Support enquiry", "Help", "Pending"],
      ["Document access", "Account", "Active"],
    ],
    action: "Add request",
    newRow: ["New request", "Help", "Pending"],
    color: "#f2c0d9",
    bars: [42, 35, 51, 62, 56, 76, 84, 92],
  },
  {
    title: "Custom workflows",
    sub: "Connect the moving parts",
    icon: Workflow,
    brand: "Flow automation",
    label: "Workflows",
    description:
      "Replace repetitive manual steps with tailored tools, connected data and practical integrations for your organisation.",
    features: [
      "Approvals & task automation",
      "API & third-party integrations",
      "Business-specific workflows",
    ],
    columns: ["Workflow", "Trigger", "Status"],
    rows: [
      ["New enquiry", "Form", "Active"],
      ["Order review", "Webhook", "Review"],
      ["Team reminder", "Schedule", "Pending"],
      ["Data sync", "API", "Active"],
    ],
    action: "Add workflow",
    newRow: ["New workflow", "Manual", "Pending"],
    color: "#f2d4a5",
    bars: [22, 38, 32, 51, 66, 59, 82, 94],
  },
];

type DemoRecord = { id: number; name: string; team: string; status: string };
function initialRecords(index: number): DemoRecord[] {
  return applications[index].rows.map(([name, team, status], id) => ({
    id,
    name,
    team,
    status,
  }));
}

function Workspace({ index }: { index: number }) {
  const app = applications[index];
  const [rows, setRows] = useState(() => initialRecords(index));
  const [range, setRange] = useState<"week" | "month">("month");
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [nav, setNav] = useState<"overview" | "records">("overview");
  const [notice, setNotice] = useState("");
  const visible = rows.filter(
    (row) =>
      (filter === "All" || row.status === filter) &&
      `${row.name} ${row.team} ${row.status}`
        .toLowerCase()
        .includes(search.toLowerCase()),
  );
  const active = rows.filter((row) => row.status === "Active").length;
  const reviewing = rows.filter((row) => row.status === "Review").length;
  const pending = rows.filter((row) => row.status === "Pending").length;
  const activeShare = Math.round((active / rows.length) * 100);
  const metricNames = ["Workspaces", "Tasks", "Requests", "Workflows"];
  function add() {
    setRows((current) => [
      ...current,
      {
        id: Math.max(...current.map((row) => row.id)) + 1,
        name: `${app.newRow[0]} ${current.length - app.rows.length + 1}`,
        team: app.newRow[1],
        status: app.newRow[2],
      },
    ]);
    setFilter("All");
    setSearch("");
    setNav("records");
    setNotice("A sample record has been added.");
  }
  function change(id: number) {
    setRows((current) =>
      current.map((row) =>
        row.id === id
          ? {
              ...row,
              status:
                row.status === "Active"
                  ? "Review"
                  : row.status === "Review"
                    ? "Pending"
                    : "Active",
            }
          : row,
      ),
    );
    setNotice("Sample status updated. The overview has been updated too.");
  }
  function reset() {
    setRows(initialRecords(index));
    setRange("month");
    setFilter("All");
    setSearch("");
    setNav("overview");
    setNotice("Sample workspace reset.");
  }
  return (
    <div className={styles.window}>
      <div className={styles.chrome}>
        <span>
          <i />
          <i />
          <i />
        </span>
        <span>
          <ShieldCheck size={11} />{" "}
          {app.brand.toLowerCase().replaceAll(" ", "-")}.example
        </span>
        <button
          type="button"
          onClick={reset}
          aria-label="Reset product lab demo"
        >
          <RotateCcw size={13} />
          <span>Reset sample</span>
        </button>
      </div>
      <div className={styles.workspace}>
        <aside
          className={styles.sidebar}
          aria-label="Product lab workspace navigation"
        >
          <div className={styles.brand}>
            <span>
              <app.icon size={22} />
            </span>
            <strong>
              {app.brand.split(" ")[0]}
              <i>.</i>
            </strong>
          </div>
          <span className={styles.navLabel}>YOUR WORKSPACE</span>
          <button
            type="button"
            aria-pressed={nav === "overview"}
            onClick={() => setNav("overview")}
          >
            <Gauge size={17} />
            Overview
          </button>
          <button
            type="button"
            aria-pressed={nav === "records"}
            onClick={() => setNav("records")}
          >
            <LayoutGrid size={17} />
            {app.label}
            <span>{rows.length}</span>
          </button>
          <div className={styles.sideHint}>
            <Layers3 size={24} />
            <strong>A place for your work.</strong>
            <p>People, information and everyday tasks. Together.</p>
          </div>
          <div className={styles.profile}>
            <span>JD</span>
            <div>
              <strong>Jordan Davis</strong>
              <small>Sample workspace</small>
            </div>
            <ChevronDown size={12} />
          </div>
        </aside>
        <div className={styles.canvas}>
          <header className={styles.workspaceHeader}>
            <div>
              <span>
                {app.brand} <ArrowRight size={10} />{" "}
                {nav === "overview" ? "Overview" : app.label}
              </span>
              <h4>
                {nav === "overview" ? "Your work, at a glance." : app.label}
              </h4>
              <p>
                {nav === "overview"
                  ? "A clear picture. A simpler working day."
                  : "Find a record or tap its status to try a different view."}
              </p>
            </div>
            <button type="button" className={styles.addButton} onClick={add}>
              <Plus size={16} />
              {app.action}
            </button>
          </header>
          {nav === "overview" && (
            <>
              <div className={styles.metrics}>
                {[
                  {
                    name: metricNames[index],
                    value: rows.length,
                    icon: app.icon,
                    sub: "In this workspace",
                  },
                  {
                    name: "Active",
                    value: active,
                    icon: Check,
                    sub: "Ready to move forward",
                  },
                  {
                    name: "Awaiting review",
                    value: reviewing,
                    icon: Clock3,
                    sub: "A little attention needed",
                  },
                ].map((metric) => (
                  <article key={metric.name}>
                    <div>
                      <span>{metric.name}</span>
                      <metric.icon size={17} />
                    </div>
                    <strong>{metric.value.toString().padStart(2, "0")}</strong>
                    <small>{metric.sub}</small>
                  </article>
                ))}
              </div>
              <div className={styles.analytics}>
                <div className={styles.chart}>
                  <div className={styles.panelTitle}>
                    <div>
                      <h5>Activity overview</h5>
                      <span>Illustrative activity · sample periods</span>
                    </div>
                    <div
                      className={styles.range}
                      role="group"
                      aria-label="Activity time range"
                    >
                      <button
                        type="button"
                        aria-pressed={range === "week"}
                        onClick={() => setRange("week")}
                      >
                        7D
                      </button>
                      <button
                        type="button"
                        aria-pressed={range === "month"}
                        onClick={() => setRange("month")}
                      >
                        30D
                      </button>
                    </div>
                  </div>
                  <div
                    className={styles.plot}
                    role="img"
                    aria-label={`Illustrative activity chart for ${range === "week" ? "7" : "30"} days`}
                  >
                    <div className={styles.gridLines} aria-hidden="true">
                      <span>100</span>
                      <span>50</span>
                      <span>0</span>
                    </div>
                    <div className={styles.bars} aria-hidden="true">
                      {app.bars.map((height, i) => (
                        <div key={i}>
                          <i
                            style={{
                              height: `${range === "month" ? height : Math.max(15, height - (i % 3) * 13)}%`,
                            }}
                          />
                          <span>{String(i + 1).padStart(2, "0")}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <div className={styles.health}>
                  <div className={styles.panelTitle}>
                    <h5>Workspace pulse</h5>
                    <span className={styles.sampleDot}>SAMPLE</span>
                  </div>
                  <div className={styles.pulse}>
                    <div
                      className={styles.donut}
                      style={{ "--active": `${activeShare}%` } as CSSProperties}
                    >
                      <span>
                        <strong>{activeShare}%</strong>
                        <small>active</small>
                      </span>
                    </div>
                    <div className={styles.legend}>
                      {[
                        { label: "Active", count: active },
                        { label: "Review", count: reviewing },
                        { label: "Pending", count: pending },
                      ].map((item) => (
                        <div key={item.label}>
                          <i data-status={item.label} />
                          <span>{item.label}</span>
                          <strong>{item.count}</strong>
                        </div>
                      ))}
                    </div>
                  </div>
                  <p>Updates when you change a record’s status.</p>
                </div>
              </div>
            </>
          )}
          <div className={styles.records}>
            <div className={styles.recordHeader}>
              <div>
                <h5>
                  {nav === "overview"
                    ? "Recent activity"
                    : `All ${app.label.toLowerCase()}`}
                </h5>
                <span>
                  {visible.length} {visible.length === 1 ? "record" : "records"}{" "}
                  in view
                </span>
              </div>
              <label className={styles.search}>
                <Search size={15} />
                <input
                  aria-label="Search demo records"
                  placeholder="Find something…"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                />
              </label>
            </div>
            <div
              className={styles.filters}
              role="group"
              aria-label="Filter demo records"
            >
              {["All", "Active", "Review", "Pending"].map((status) => (
                <button
                  type="button"
                  key={status}
                  aria-pressed={filter === status}
                  onClick={() => setFilter(status)}
                >
                  {status}
                  {status === "All" && <span>{rows.length}</span>}
                </button>
              ))}
              <span>
                Tap a status to update it <ArrowRight size={11} />
              </span>
            </div>
            <span className={styles.tableHint}>Scroll sideways to see every column.</span>
            <div className={styles.tableWrap} tabIndex={0} role="region" aria-label="Demo records table. Scroll horizontally to see all columns.">
              <table>
                <thead>
                  <tr>
                    {app.columns.map((column) => (
                      <th key={column}>{column}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {visible.map((row) => (
                    <tr key={row.id}>
                      <td>
                        <span className={styles.recordName}>
                          <span className={styles.recordMark}>
                            {row.name.slice(0, 1)}
                          </span>
                          <strong>{row.name}</strong>
                        </span>
                      </td>
                      <td>{row.team}</td>
                      <td>
                        <button
                          type="button"
                          className={styles.status}
                          data-status={row.status}
                          aria-label={`Change status for ${row.name}`}
                          onClick={() => change(row.id)}
                        >
                          {row.status === "Active" ? (
                            <Check size={11} />
                          ) : row.status === "Review" ? (
                            <Clock3 size={11} />
                          ) : (
                            <Circle size={9} />
                          )}{" "}
                          {row.status}
                        </button>
                      </td>
                    </tr>
                  ))}
                  {!visible.length && (
                    <tr>
                      <td colSpan={3}>
                        <div className={styles.empty}>
                          <Search size={22} />
                          <strong>No matching records.</strong>
                          <span>Try another search or filter.</span>
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
          <div className={styles.workspaceFoot}>
            <span>
              <i /> Interactive sample · nothing is submitted
            </span>
            <span role="status" aria-live="polite">
              {notice || "Add, search and update. Make yourself at home."}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ProductLab() {
  const [selected, setSelected] = useState(0);
  const app = applications[selected];
  return (
    <section
      className={styles.lab}
      id="application-explorer"
      aria-labelledby="product-lab-title"
      style={{ "--lab-accent": app.color } as CSSProperties}
    >
      <div className={styles.container}>
        <div className={styles.heading}>
          <div>
            <span className={styles.eyebrow}>
              <span /> THE PRODUCT LAB
            </span>
            <h2 id="product-lab-title">
              Don’t just imagine it.
              <br />
              <em>Experience it.</em>
            </h2>
          </div>
          <p>
            Choose a product. Explore a sample workspace. Try the tools your
            team could use every day.
          </p>
        </div>
        <div
          className={styles.types}
          role="group"
          aria-label="Choose an application demo"
        >
          {applications.map((item, index) => (
            <button
              type="button"
              key={item.title}
              aria-pressed={selected === index}
              onClick={() => setSelected(index)}
              style={{ "--tile-accent": item.color } as CSSProperties}
            >
              <span className={styles.typeIcon}>
                <item.icon size={23} />
              </span>
              <div>
                <strong>{item.title}</strong>
                <small>{item.sub}</small>
              </div>
              <span className={styles.typeArrow}>
                {selected === index ? (
                  <Check size={17} />
                ) : (
                  <ArrowUpRight size={17} />
                )}
              </span>
            </button>
          ))}
        </div>
        <div className={styles.productHeader}>
          <div>
            <span className={styles.productGlyph}>
              <app.icon size={20} />
            </span>
            <div>
              <h3>{app.brand}</h3>
              <span>Interactive {app.title.toLowerCase()} concept</span>
            </div>
          </div>
          <span>
            <i /> YOUR NEXT PRODUCT COULD START HERE
          </span>
        </div>
        <Workspace key={selected} index={selected} />
        <div className={styles.productFoot}>
          <div>
            <span className={styles.eyebrow}>BUILT AROUND YOUR BUSINESS</span>
            <h3>{app.title}</h3>
            <p>{app.description}</p>
          </div>
          <div>
            <ul>
              {app.features.map((feature) => (
                <li key={feature}>
                  <Check size={14} />
                  {feature}
                </li>
              ))}
            </ul>
            <Link href="/contact?service=web-applications">
              Let’s explore your idea <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
