import Image from "next/image";
import type { ReactNode } from "react";

/** Content follows "P100 Brochure Rev0, Dec-2026". Shown at /models/p100. */

const IMG = "/images/p100";

const STATS = [
  { value: "100 kW", label: "Max Capacity" },
  { value: "120–480 V", label: "Voltage Range" },
  { value: "1Ph | 3Ph", label: "Phase Support" },
  { value: "3000 CFM", label: "Airflow (Unrestricted)" },
  { value: "12.5 kW", label: "Min Load Step" },
  { value: "50/60 Hz", label: "Frequency" },
];

const FEATURES: [string, string][] = [
  ["Wide Voltage Range", "100 kW at 480/240 VAC; 75, 69 and 62 kW at 415/208, 400/200 and 380/190 VAC respectively."],
  ["Single- and Three-Phase", "Single-phase at 240, 208 and 120 VAC; up to 66 kW with a Cam-Lok splitter."],
  ["Full Load-Step Control", "Four switch-selected steps: 12.5, 12.5, 25 and 50 kW at 480/240 VAC."],
  ["3000 CFM Cooling", "Twelve built-in DC brushless fans deliver 3000 CFM of unrestricted airflow to cool the load elements."],
  ["Overheating and Fuse Protection", "Overheating protection, and every load step is protected by Class T fast-acting fuses."],
  ["Fan and Control-Power Trips", "Fan failure or a control-power fault trips the load bank to a safe state."],
  ["Tilt-Over and Wrong-Voltage Protection", "Load is removed if the unit tips over, and the unit is protected if the selector is set to the wrong voltage."],
  ["Digital Meter and Data Logging", "Live readings on the panel meter. Log test data with TestWatt software on any Windows PC, laptop or tablet via USB."],
];

/** [voltages, phase, kW, load steps, notes] */
const LOAD_STEPS: [string, string, string, string, string][] = [
  ["480/240 VAC", "3 Ph", "100", "12.5 | 12.5 | 25 | 50", "–"],
  ["415/208 VAC", "3 Ph", "75", "9 | 9 | 19 | 37", "–"],
  ["400/200 VAC", "3 Ph", "69", "9 | 9 | 17 | 35", "–"],
  ["380/190 VAC", "3 Ph", "62", "8 | 8 | 16 | 31", "–"],
  ["120 VAC", "3 Ph", "25", "3 | 3 | 6 | 13", "–"],
  ["240 VAC", "1 Ph", "66", "8 | 8 | 17 | 33", "Cam-Lok splitter and extra cable"],
  ["240 VAC", "1 Ph", "50", "6 | 6 | 13 | 25", "–"],
  ["208 VAC", "1 Ph", "50", "6 | 6 | 13 | 25", "Cam-Lok splitter and extra cable"],
  ["208 VAC", "1 Ph", "38", "5 | 5 | 9 | 19", "–"],
  ["120 VAC", "1 Ph", "17", "2 | 2 | 4 | 8", "Cam-Lok splitter and extra cable"],
  ["120 VAC", "1 Ph", "13", "2 | 2 | 3 | 6", "–"],
];

const PANEL: [string, string][] = [
  ["Operation Selector", "480 V / OFF / 240 V."],
  ["Load On/Off", "applies or removes all selected steps."],
  ["Load Step Switches", "12.5 kW, 12.5 kW, 25 kW and 50 kW."],
  ["Digital Power Meter", "live load readings on the front panel, with data logging through TestWatt software."],
  ["USB Port", "connects by USB cable to any Windows-based laptop, tablet or PC running TestWatt software for live monitoring and data logging."],
  ["Test Jacks", "L1, L2, L3 and GND for an external meter or analyzer."],
  ["Indicator Lamps", "L1, L2, L3, AC Power and Blowers."],
  ["Fuses", "Class T fast-acting fuses on every load step; easy-to-replace control-circuit fuses AC F1, DC F2 and DC F3."],
  ["Load Connections", "Cam-Lok, L1 brown, L2 orange, L3 yellow, GND green."],
];

/** [label, value] */
const SPECS_LEFT: [string, string][] = [
  ["Model", "TestWatt P100"],
  ["Type", "Portable resistive load bank"],
  ["Max Capacity", "100 kW at 480/240 VAC, 3-phase"],
  ["Other 3-ph kW", "75 @ 415/208, 69 @ 400/200, 62 @ 380/190 VAC"],
  ["Voltage Range", "120–480 V"],
  ["Nominal Voltage", "240/480 VAC, 3-phase"],
  ["Phase Support", "1-phase and 3-phase"],
  ["Frequency", "50/60 Hz"],
  ["Min Load Step", "12.5 kW"],
  ["Duty Cycle", "Continuous"],
  ["Airflow", "3000 CFM (unrestricted)"],
  ["Construction", "Aluminum and galvanized steel, gray powder coat"],
  ["Installation", "Indoors, on a flat, level surface"],
];

const SPECS_RIGHT: [string, string][] = [
  ["Load Elements", "TestWatt-designed NiCr, thermally derated, ±5%"],
  ["Cooling", "12 built-in DC brushless fans"],
  ["Fan / Control Power", "External 115 V, 1-ph, 60 Hz, 15 A"],
  ["Operation Select", "480 V / OFF / 240 V switch"],
  ["Metering", "Digital meter; USB data logging with TestWatt software"],
  ["Test Points", "L1, L2, L3 and GND jacks"],
  ["Indicators", "L1, L2, L3, AC Power, Blowers"],
  ["Protection", "Overheat, tilt-over, wrong voltage, fan-fail and control-power trips"],
  ["Fuses", "Class T fast-acting on load steps; control-circuit fuses"],
  ["Connections", "Cam-Lok: L1 brown, L2 orange, L3 yellow, GND green"],
  ["Options", "Hard transport and storage case"],
  ["Certification", "UL or ETL in progress"],
];

const SCREEN_SHOWS: [string, string][] = [
  ["Live Readings", "Voltage, frequency, total kW, amperes and power factor in large, easy-to-read figures."],
  ["Load Step Response", "Voltage drop when load is added and recovery time, shown against their limits."],
  ["Phase Balance", "Difference between phases checked against a 2% limit."],
  ["Per-Phase Details", "Voltage, current, kW, power factor and status for L1, L2 and L3."],
];

const NEEDS: [string, string][] = [
  ["Computer", "Any Windows-based laptop, tablet or PC"],
  ["Connection", "USB cable to the load bank’s USB port (supplied with the load bank)"],
  ["Software", "TestWatt load bank software (supplied with the load bank)"],
];

const CASE_PHOTOS = [
  { name: "case-front", width: 495, caption: "Front with latches and handle" },
  { name: "case-upright", width: 497, caption: "Upright on casters" },
  { name: "case-handle", width: 497, caption: "Molded pull handle" },
  { name: "case-corners", width: 497, caption: "Ball corners and latch detail" },
];

const SERVICES: [string, string][] = [
  ["Selection Support", "Help choosing the right load bank for your generator or UPS testing."],
  ["Repair", "Fault diagnosis and repair to get load banks back in service."],
  ["Upgrade", "Control panel and software upgrades for remote control and logging."],
  ["Annual Maintenance (AMC)", "Scheduled inspection and testing to keep your fleet ready."],
  ["Training", "Hands-on training on safe setup, connection and testing."],
  ["Custom Load Banks", "Built to your voltage, kW and load step requirements."],
];

function Photo({ name, width, height, alt, sizes, eager = false }: {
  name: string;
  width: number;
  height: number;
  alt: string;
  sizes: string;
  /** For the picture visible as soon as the page opens. */
  eager?: boolean;
}) {
  return (
    <Image
      src={`${IMG}/${name}.webp`}
      width={width}
      height={height}
      alt={alt}
      sizes={sizes}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : "auto"}
      quality={85}
    />
  );
}

/** Cards with a red check mark beside each title. */
function CheckCards({ items, columns = 2 }: { items: [string, string][]; columns?: 2 | 3 }) {
  return (
    <ul className={`p100-cards${columns === 3 ? " p100-cards--3" : ""}`}>
      {items.map(([title, text]) => (
        <li key={title} className="p100-card">
          <p className="p100-card__title">{title}</p>
          <p>{text}</p>
        </li>
      ))}
    </ul>
  );
}

/** One full-width band of the page; bands alternate white and light grey. */
function Band({ tint = false, children }: { tint?: boolean; children: ReactNode }) {
  return (
    <div className={`p100-band${tint ? " p100-band--tint" : ""}`}>
      <div className="container">{children}</div>
    </div>
  );
}

export default function P100Datasheet({ headingAs = "h2" }: { headingAs?: "h1" | "h2" }) {
  const Title = headingAs;
  // Section headings sit one level below the page title.
  const Heading = headingAs === "h1" ? "h2" : "h3";

  return (
    <section id="p100" className="ds p100" aria-labelledby="p100-heading">
      {/* Hero: brochure cover */}
      <Band>
        <div className="p100-hero">
          <div>
            <p className="p100-kicker">Portable resistive load bank</p>
            <Title id="p100-heading" className="p100-title">
              TestWatt P100
            </Title>
            <p className="p100-subtitle">100 kW of Portable Load Testing from 120 to 480 V</p>
            <p>
              Portable resistive load bank for precision testing of <strong>generators</strong>,{" "}
              <strong>UPS systems and power infrastructure</strong>. The P100 delivers up to{" "}
              <strong>100 kW at 480/240 VAC</strong>, three-phase, and is configurable across{" "}
              <strong>single- and three-phase voltages from 120 to 480 V</strong> with full load-step control.
            </p>
            <p className="p100-cert">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path d="M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6l7-3z" strokeLinejoin="round" />
                <path d="M9 12l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span>
                <strong>Certification underway:</strong> TestWatt is in discussions with UL to certify the P100 to UL or
                ETL standards.
              </span>
            </p>
          </div>
          <figure className="p100-hero__figure">
            <Photo
              name="intake-side"
              width={689}
              height={876}
              alt="TestWatt P100 portable load bank showing the twelve cooling fans, carry handles and Cam-Lok connectors"
              sizes="(max-width: 900px) 80vw, 440px"
              eager
            />
            {/* <figcaption>Cam-Lok load connections: L1 brown, L2 orange, L3 yellow, GND green</figcaption> */}
          </figure>
        </div>

        <ul className="p100-stats">
          {STATS.map((s) => (
            <li key={s.label}>
              <span className="p100-stats__value">{s.value}</span>
              <span className="p100-stats__label">{s.label}</span>
            </li>
          ))}
        </ul>
      </Band>

      <Band tint>
        <Heading className="p100-heading">Features</Heading>
        <CheckCards items={FEATURES} />
      </Band>

      <Band>
        <Heading id="p100-load-steps" className="p100-heading">
          Load Steps and Capacities
        </Heading>
        <div className="p100-table-wrap">
          <table className="p100-table" aria-labelledby="p100-load-steps">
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
              {LOAD_STEPS.map(([voltage, phase, kw, steps, notes]) => (
                <tr key={`${voltage}-${phase}-${kw}`}>
                  <th scope="row">{voltage}</th>
                  <td>{phase}</td>
                  <td>
                    <strong>{kw}</strong>
                  </td>
                  <td>{steps}</td>
                  <td>{notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="p100-note">
          Load steps are configurable by voltage and phase. Need help sizing your load bank? Call (248) 770-4961 or visit
          www.TestWatt.com.
        </p>
        <div className="p100-panel">
          <p className="p100-card__heading">TestWatt-Designed Resistor Load Elements</p>
          <p>
            Our resistor elements are built to deliver the rated kW on every load step. Conservative, thermally derated
            designs and high-quality nickel-chrome alloy keep resistance drift to a minimum, with a tolerance of ±5%.
          </p>
        </div>
      </Band>

      <Band tint>
        <Heading className="p100-heading">Operator Control Panel</Heading>
        <div className="p100-control">
          <div className="p100-control__image">
            <Photo
              name="control-panel"
              width={425}
              height={866}
              alt="P100 front panel: power meter, operation and load switches, USB port, test jacks, lamps, load-step switches, fuses and Cam-Lok connectors"
              sizes="(max-width: 900px) 70vw, 340px"
            />
          </div>
          <ul className="p100-list">
            {PANEL.map(([label, text]) => (
              <li key={label}>
                <strong>{label}:</strong> {text}
              </li>
            ))}
          </ul>
        </div>
      </Band>

      <Band>
        <Heading id="p100-specs-heading" className="p100-heading">
          Specifications
        </Heading>
        <div className="p100-specs">
          {[SPECS_LEFT, SPECS_RIGHT].map((specs) => (
            <table key={specs[0][0]} aria-labelledby="p100-specs-heading">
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

        <Heading className="p100-heading">Product Views</Heading>
        <div className="p100-views">
          <figure>
            <Photo
              name="exhaust-side"
              width={548}
              height={696}
              alt="P100 hot air exhaust side with grille, carry handles and control panel"
              sizes="(max-width: 900px) 80vw, 360px"
            />
            {/* <figcaption>Hot air exhaust side</figcaption> */}
          </figure>
          <figure>
            <Photo
              name="intake-side"
              width={689}
              height={876}
              alt="P100 air intake side with twelve cooling fans"
              sizes="(max-width: 900px) 80vw, 360px"
            />
            {/* <figcaption>Air intake side with twelve DC brushless cooling fans</figcaption> */}
          </figure>
        </div>
        {/* <p className="p100-note p100-note--center">
          Cooling air enters the fan side and hot air leaves the grille side, away from personnel. Place the exhaust so
          hot air is not drawn back into the intake.
        </p> */}
      </Band>

      <Band tint>
        <Heading className="p100-heading">Data Logging with TestWatt Software</Heading>
        <p className="p100-lead">
          Connect the P100’s USB port to any Windows-based laptop, tablet or PC with a USB cable. TestWatt software shows
          live test readings in plain language and logs the data for your records and reports.
        </p>
        <figure className="p100-screen">
          <Photo
            name="testing-data"
            width={2171}
            height={1130}
            alt="Testing Data screen showing 480 V, 60.0 Hz, 75 kW, power factor 1.00 and readings for each phase"
            sizes="(max-width: 1100px) 92vw, 1000px"
          />
          {/* <figcaption>Testing Data screen in TestWatt software (sample readings)</figcaption> */}
        </figure>
        <p className="p100-subheading">What the Screen Shows</p>
        <CheckCards items={SCREEN_SHOWS} />
        <p className="p100-subheading">What You Need</p>
        <ul className="p100-needs">
          {NEEDS.map(([label, text]) => (
            <li key={label}>
              <span>{label}</span>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </Band>

      <Band>
        <Heading className="p100-heading">Options</Heading>
        <div className="p100-panel p100-panel--outline">
          <p className="p100-kicker">Equipment protection</p>
          <p className="p100-card__heading">Hard Transport and Storage Case</p>
          <p>
            Black hard case with handles and casters to protect the P100 in transport and storage. Aluminum edge trim,
            ball corners, recessed latches and handles, and a molded pull handle for easy moving.
          </p>
          <div className="p100-case">
            {CASE_PHOTOS.map((photo) => (
              <figure key={photo.name}>
                <Photo
                  name={photo.name}
                  width={photo.width}
                  height={293}
                  alt={`P100 hard case: ${photo.caption.toLowerCase()}`}
                  sizes="(max-width: 700px) 46vw, 280px"
                />
                {/* <figcaption>{photo.caption}</figcaption> */}
              </figure>
            ))}
          </div>
        </div>
        <div className="p100-panel p100-panel--outline">
          <p className="p100-kicker">Trade-in program</p>
          <p>
            Replacing older load banks? We can take back your old units, reuse their good components, and give you a
            credit against your new order.
          </p>
        </div>

        <Heading className="p100-heading">TestWatt Services</Heading>
        <CheckCards items={SERVICES} columns={3} />
      </Band>
    </section>
  );
}
