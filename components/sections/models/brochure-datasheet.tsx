import Image from "next/image";
import { SectionHeading } from "@/components/ui";

/** Shared layout of the product brochures; each model's own content lives in its data file (p300.ts, p600.ts, p1200.ts). */

export type BrochureModel = {
  name: string;
  kw: number;
  /** Load shown running on the software home screenshot. */
  remoteKw: number;
  intro: string[];
  stats: { value: string; label: string }[];
  features: [string, string][];
  /** [voltage, phase, kW, load steps, notes] */
  loadSteps: [string, string, string, string, string][];
  loadNote: string;
  panelSize: [number, number];
  panelSwitches: string;
  panelCards: [string, string][];
  /** [label, value] */
  specsLeft: [string, string][];
  specsRight: [string, string][];
  enclosure: string;
  /** "portable" when left out. */
  mobility?: "portable" | "stationary";
  /** Left out when the brochure has no drawing yet. */
  drawing?: { width: number; height: number; alt: string };
  dimensions: { value: string; label: string }[];
  connections: [string, string][];
  handling: [string, string][];
  /** Replaces the standard "Included with Every ..." list. */
  included?: string[];
};

type Shot = { src: string; width: number; height: number; alt: string };

const shot = (model: string, name: string, width: number, height: number, alt: string): Shot => ({
  src: `/images/${model.toLowerCase()}/${name}.webp`,
  width,
  height,
  alt,
});

type Block = { tag?: string; title: string; text: string; points?: string[]; shot: Shot };

const modes = ({ name, kw, remoteKw }: BrochureModel): Block[] => [
  {
    tag: "Manual mode",
    title: "Toggle Switches",
    text: "Load steps are switched on and off using the toggle switches on the panel, with the mode selector set to MAN.",
    points: ["Toggle Switch for Every Load Step", "Display Shows Voltage, Current, Power and Frequency", "No Computer Required"],
    shot: shot(name, "manual-mode", 875, 530, "Manual mode screen showing voltage, current, power and frequency"),
  },
  {
    tag: "Automatic mode • Local",
    title: "Basic Controls",
    text: "Operated from the 7-inch touchscreen, with the mode selector at AUTO and Local selected on the display. Switch individual load steps and the fan on or off, with live power, voltage, current and frequency.",
    shot: shot(name, "basic-controls", 941, 569, "Basic controls screen with the fan and all eight load steps switched on"),
  },
  {
    tag: "Automatic mode • Local",
    title: "Advanced Controls",
    text: `Enter a kW setpoint from 0 to ${kw} kW, apply or drop load, and start or stop saved load profiles.`,
    shot: shot(name, "advanced-controls", 941, 569, `Advanced controls screen with a ${kw} kW setpoint, apply and drop load buttons and load profile controls`),
  },
  {
    tag: "Automatic mode • Remote",
    title: "PC, Laptop or Tablet",
    text: `The ${name} is operated from an external PC, laptop or tablet running TestWatt software, with Remote selected on the display.`,
    points: ["Automated Generator and Data Center Tests", "Data Logging and Reports", "Control of Multiple Linked Load Banks"],
    shot: shot(name, "remote-home", 875, 551, `TestWatt software home screen with ${remoteKw} kW load running`),
  },
];

const standard = ({ name }: BrochureModel): Block[] => [
  {
    title: "Auto Load Leveling",
    text: "Maintains generator load at or above a set minimum by applying load automatically as site demand falls. An external CT at the generator output monitors generator loading, with the option to include or exclude load bank power in the calculation.",
    points: ["Prevents Wet Stacking at Light Load", "Adjustable Minimum Load and Response Time", "Load Bank Contribution Limited to a Set Maximum"],
    shot: shot(name, "auto-load-leveling", 1001, 629, "Auto load leveling screen holding the generator at 30% load"),
  },
  {
    title: "Power Export Control / Regen Control",
    text: "An external CT with reverse polarity, connected to an additional power meter in the load bank, senses reverse current. Load is applied until reverse current is zero or within the accepted limit.",
    points: ["Prevents Unwanted Export to the Utility Grid", "Adjustable Accepted Reverse Power", "Fail-Safe Load on Loss of Meter Signal"],
    shot: shot(name, "power-export-control", 1001, 629, "Power export control screen with the load bank absorbing 60 kW of surplus power"),
  },
  {
    title: "Modbus Control",
    text: `Allows BMS, SCADA and PLC systems to start, stop and set the ${name} remotely.`,
    points: ["Modbus TCP (Ethernet)", "Local Panel or Remote Control Selection", "Documented Register Map"],
    shot: shot(name, "modbus-control", 1001, 629, "Modbus control screen with TCP settings and register map"),
  },
];

const software = ({ name }: BrochureModel): Block[] => [
  {
    title: "Run a Test",
    text: "Ready-made generator and data center tests. Set load profiles from seconds to hours and repeat tests automatically.",
    shot: shot(name, "run-a-test", 1067, 671, "Run a test screen with test list and load profiles"),
  },
  {
    title: "Testing Data",
    text: "Voltage, frequency, power, power factor, voltage drop, recovery time and phase balance, with per-phase details for technicians.",
    shot: shot(name, "testing-data", 1067, 671, "Testing data screen with readings for each phase"),
  },
  {
    title: "Units",
    text: "Link several load banks and control them as one system, with the status of every unit at a glance.",
    shot: shot(name, "units", 1067, 671, "Units screen showing four linked load banks"),
  },
  {
    title: "Reports",
    text: "Every test saved by date and time. Save PDF reports, export data to Excel or email a report.",
    shot: shot(name, "reports", 1067, 671, "Reports screen listing past tests with PDF, Excel and email options"),
  },
];

const SUPPORT: [string, string][] = [
  ["Load Bank Selection", "Guidance in selecting the right load bank model for the requirements of each application."],
  ["Custom Load Bank Development", "Load banks designed and developed to meet specific site, rating and test requirements."],
  ["Early Risk Identification", "Potential limitations identified at the design stage, before they affect cost, schedule or performance."],
];

const SERVICES: [string, string][] = [
  ["Repair", "Repair of TestWatt and other manufacturers’ load banks."],
  ["Upgrade", "New TestWatt controls and software for existing load banks."],
  ["AMC", "Annual maintenance contracts to keep your load banks ready."],
  ["Training", "Operator training on the panel, software and test programs."],
];

export function Cards({ items, columns = 2 }: { items: [string, string][]; columns?: 2 | 3 | 4 }) {
  return (
    <ul className={`ds-cards${columns > 2 ? ` ds-cards--${columns}` : ""}`}>
      {items.map(([title, text]) => (
        <li key={title} className="ds-card">
          <h4 className="ds-card__title">{title}</h4>
          <p>{text}</p>
        </li>
      ))}
    </ul>
  );
}

export function Checks({ items }: { items: string[] }) {
  return (
    <ul className="ds-bullets">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function Screen({ shot, sizes }: { shot: Shot; sizes: string }) {
  return <Image {...shot} alt={shot.alt} sizes={sizes} quality={85} className="ds-shot" />;
}

/** Screenshot beside its description, one row per item. */
function Rows({ blocks }: { blocks: Block[] }) {
  return blocks.map((b) => (
    <div key={b.title} className="ds-row ds-row--media">
      <Screen shot={b.shot} sizes="(max-width: 900px) 92vw, 600px" />
      <div>
        {b.tag && <p className="ds-tag">{b.tag}</p>}
        <h4 className="ds-subheading">{b.title}</h4>
        <p>{b.text}</p>
        {b.points && <Checks items={b.points} />}
      </div>
    </div>
  ));
}

export default function BrochureDatasheet({ model }: { model: BrochureModel }) {
  const { name, kw, drawing } = model;
  const headingId = `${name.toLowerCase()}-heading`;
  const stepsId = `${name.toLowerCase()}-load-steps`;
  const panelItems = [
    "7-Inch HMI Touchscreen Display",
    "Digital Power Meter",
    "Emergency Stop Push Button",
    "Toggle Switch for Every Load Step",
    "Power and Auto / Manual Mode Switches",
    model.panelSwitches,
    "Control Power and Blower Power Selector Switches",
    `Mounted on the ${name} Enclosure`,
  ];
  const included = model.included ?? [
    `${name} Load Bank, ${kw} kW in Eight Load Steps`,
    "Factory Tested Before Shipment",
    "TestWatt Control Panel with Sunlight-Readable Touchscreen",
    "TestWatt Remote Control Software",
    "Auto Load Leveling, Power Export Control and Modbus Control",
    "Modbus Register Map",
    "Spare Parts Kit for Emergency Replacement",
    "Transportation Cage",
    "Operation and Maintenance Manual",
    "1-Year Warranty on Parts and Workmanship",
  ];

  return (
    <section className="section ds" aria-labelledby={headingId}>
      <div className="container">
        <SectionHeading
          kicker="Resistive load bank • Product brochure"
          heading={<span id={headingId}>{name}</span>}
          body={model.intro.slice(1)}
          className="section-heading--mb"
        />
        <p className="ds-tag">UL / ETL certification in process</p>

        <div className="ds-stats ds-stats--6">
          {model.stats.map((s) => (
            <div key={s.label} className="ds-stat">
              <span className="ds-stat__value">{s.value}</span>
              <span className="ds-stat__label">{s.label}</span>
            </div>
          ))}
        </div>

        <h2 className="ds-heading">Features</h2>
        <Cards items={model.features} />

        <h2 id={stepsId} className="ds-heading">
          Load Steps and Capacities
        </h2>
        <div className="ds-table-wrap ds-table-wrap--note">
          <table className="ds-table" aria-labelledby={stepsId}>
            <thead>
              <tr>
                <th scope="col">Voltage</th>
                <th scope="col">Phase</th>
                <th scope="col">kW</th>
                <th scope="col">Load Steps (kW)</th>
                <th scope="col">Notes</th>
              </tr>
            </thead>
            <tbody>
              {model.loadSteps.map(([voltage, phase, kw, steps, notes]) => (
                <tr key={`${voltage}-${phase}`}>
                  <td>{voltage}</td>
                  <td className="ds-table__center">{phase}</td>
                  <td className="ds-table__center">{kw}</td>
                  <td>{steps}</td>
                  <td>{notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="ds-note">{model.loadNote}</p>

        <h2 className="ds-heading">TestWatt Control Panel</h2>
        <p>
          Recessed into the side of the enclosure, with a touchscreen for automatic operation and a labeled toggle switch
          for every load step.
        </p>
        <Screen
          shot={shot(
            name,
            "control-panel",
            model.panelSize[0],
            model.panelSize[1],
            `${name} control panel with power meter, control and blower power selectors, HMI touchscreen, emergency stop, load step switches and system switches`,
          )}
          sizes="(max-width: 1240px) 92vw, 1200px"
        />
        <div className="ds-panel-list">
          <Checks items={panelItems} />
        </div>
        <Cards items={model.panelCards} />

        <h2 className="ds-heading">Operating Modes</h2>
        <p className="ds-intro">
          A mode selector on the panel switches between Manual and Automatic. In Automatic mode, Local or Remote
          operation is selected on the display.
        </p>
        <Rows blocks={modes(model)} />

        <h2 className="ds-heading">Standard on Every {name}</h2>
        <p className="ds-intro">
          Site power management functions are included in the base {name}, not sold as extra-cost options. They extend the
          load bank beyond scheduled testing to continuous site power management.
        </p>
        <Rows blocks={standard(model)} />

        <h2 className="ds-heading">TestWatt Software</h2>
        <p className="ds-intro">
          Included with every {name}. TestWatt software runs on an external PC, laptop or tablet in Automatic Remote mode.
          The {name} can be integrated with a Wi-Fi router and tablets easily through additional TestWatt-supplied hardware
          and software.
        </p>
        <div className="ds-row">
          {software(model).map((b) => (
            <div key={b.title}>
              <Screen shot={b.shot} sizes="(max-width: 900px) 92vw, 600px" />
              <h4 className="ds-subheading ds-subheading--shot">{b.title}</h4>
              <p>{b.text}</p>
            </div>
          ))}
        </div>

        <h2 className="ds-heading">Specifications</h2>
        <div className="ds-row">
          {[model.specsLeft, model.specsRight].map((specs) => (
            <table key={specs[0][0]} className="ds-spec" aria-label={`${name} specifications`}>
              <tbody>
                {specs.map(([label, value]) => (
                  <tr key={label}>
                    <th scope="row">{label}</th>
                    <td>{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ))}
        </div>

        <h2 className="ds-heading">Dimensions and Connections</h2>
        {model.dimensions.length > 0 ? <p className="ds-intro">
          Outdoor {model.mobility ?? "portable"} enclosure in {model.enclosure}. Dimensions in inches [mm].
        </p> : <></>}
        {drawing && (
          <div className="ds-drawing">
            <Screen
              shot={shot(name, "dimensions-views", drawing.width, drawing.height, drawing.alt)}
              sizes="(max-width: 900px) 92vw, 820px"
            />
          </div>
        )}
        <div className="ds-stats ds-stats--dims">
          {model.dimensions.map((d) => (
            <div key={d.label} className="ds-stat">
              <span className="ds-stat__value">{d.value}</span>
              <span className="ds-stat__label">{d.label}</span>
            </div>
          ))}
        </div>
        <div className="ds-row">
          <div>
            <h3 className="ds-subheading">Connection Side</h3>
            <div className="ds-stack">
              <Cards items={model.connections} />
            </div>
          </div>
          <div>
            <h3 className="ds-subheading">Handling and Airflow</h3>
            <div className="ds-stack">
              <Cards items={model.handling} />
            </div>
          </div>
        </div>

        <h2 className="ds-heading">Engineering Support</h2>
        <p className="ds-intro">
          TestWatt works alongside clients from specification through delivery, so every load bank is the right fit for
          the application.
        </p>
        <Cards items={SUPPORT} columns={3} />

        <div className="ds-row">
          <div>
            <h2 className="ds-heading">Included with Every {name}</h2>
            <Checks items={included} />
            <p>
              <strong>Wireless Option:</strong> The {name} can be integrated with a Wi-Fi router and tablets easily through
              additional TestWatt-supplied hardware and software.
            </p>
          </div>
          <div>
            <h2 className="ds-heading">TestWatt Services</h2>
            <div className="ds-stack">
              <Cards items={SERVICES} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
