import Image from "next/image";
import { Cards, Checks } from "@/components/sections/models/brochure-datasheet";
import { SectionHeading } from "@/components/ui";

/** Content of this page follows "Software Brochure Rev0, Dec-2026". */

const IMG = "/images/software";

const HIGHLIGHTS: [string, string][] = [
  ["Any Manufacturer", "Designed for load banks with Modbus register data available."],
  ["Your Software", "You receive the development files, and the software is your property."],
  ["Up to 250 Load Banks", "Operate one unit or a complete fleet from one screen."],
  ["Automated Testing", "Built-in generator and data center tests with repeat cycles."],
  ["Recorded Results", "Readings saved every minute, with PDF and Excel output. Captures data during a fault or warning."],
  ["Software Only", "Works with the controls already installed in your load banks."],
];

/** [task, separate manufacturer systems, with TestWatt software] */
const CHANGES = [
  ["Operation", "Different screens for each make", "Same screens across the fleet"],
  ["Units Together", "Set by hand, one at a time", "One total load applied across units"],
  ["Testing", "A separate procedure for each make", "One set of built-in test programs"],
  ["Test Records", "Different files and formats", "One PDF and Excel report format"],
  ["Training", "Repeated for each system", "One training program for operators"],
];

const KEEP = [
  "Your Existing Load Banks",
  "Their Installed Controls and Local Panels",
  "Their Emergency Stops and Safety Circuits",
];

const SUPPLIES = [
  "LabVIEW-Based Software and Development Files",
  "Setup of Each Load Bank in the Software",
  "Training and Software Support",
];

const REGISTERS = [
  ["Load Commands", "Load setpoint or load steps", "Applying and removing load"],
  ["Unit Commands", "Start, stop and fan control", "Running and stopping the load bank"],
  ["Readings", "Power, voltage, current and frequency", "Live display, data logging and reports"],
  ["Status", "Running state, fan and temperature, depending on the available data", "Condition shown on the Units screen"],
  ["Alarms", "Fault and alarm signals", "Operator messages"],
];

const SETUP_STEPS: [string, string][] = [
  ["1. Identify", "You provide the make, model and rating of each load bank."],
  ["2. Obtain Data", "You provide the Modbus register data from the manufacturer."],
  ["3. Set Up", "Each load bank is added to the software with its own registers."],
  ["4. Verify", "Commands and readings are checked on each load bank."],
];

const ROLES = [
  ["Your Company", "Load bank details, register data, access to units and a Windows device"],
  ["Load Bank Manufacturer", "Modbus register data for each model, at your request"],
  ["TestWatt", "Software, development files, setup, functional check, training and support"],
];

const HOME_CONTROLS: [string, string][] = [
  ["Load Steps", "Tap any step to switch it on or off."],
  ["Quick Set", "Go to 25, 50, 75 or 100% load."],
  ["Remove All Load", "Removes all load with one button."],
];

const TEST_STEPS: [string, string][] = [
  ["1. Choose a Test", "Select a generator, data center or custom test."],
  ["2. Set the Profiles", "Adjust load, time and repeat cycles as required."],
  ["3. Start", "The test runs by itself, from first load to last."],
  ["Save for Next Time", "Keep your settings as a Custom Test."],
];

type Feature = { title: string; text: string; points: string[]; image: string; width: number; height: number; alt: string };

const HOME: Feature = {
  title: "Home",
  text: "See the load and the condition of the load bank, and change the load with one tap.",
  points: [
    "Total Load in kW and as a Percentage of Rating",
    "Voltage, Current and Frequency with Status",
    "Plain Status Message at the Top",
    "Running Time of the Current Test",
    "Fan and Temperature Status",
  ],
  image: "home",
  width: 1373,
  height: 860,
  alt: "Home screen with 225 kW of load running and a button for each load step",
};

const RUN_A_TEST: Feature = {
  title: "Run a Test",
  text: "Choose a built-in test or create a custom one. The software applies each load for the set time.",
  points: [
    "Up to 10 Load Profiles per Test",
    "Load Entered as a Percentage",
    "Time in Seconds, Minutes or Hours",
    "Automatic Repeat Cycles",
    "Total Test Time Calculated on Screen",
  ],
  image: "run-a-test",
  width: 1373,
  height: 860,
  alt: "Run a Test screen with the list of generator and data center tests and four load profiles",
};

const TESTING_DATA: Feature = {
  title: "Testing Data",
  text: "One screen shows how the power source performs under load. Readings depend on the data each load bank provides.",
  points: ["Voltage and Frequency Stability", "Power and Power Factor", "Phase Balance", "Voltage, Current and kW for Each Phase"],
  image: "testing-data",
  width: 1313,
  height: 821,
  alt: "Testing Data screen with voltage, frequency, power, power factor, phase balance and per-phase readings",
};

const REPORTS: Feature = {
  title: "Reports",
  text: "Every test is stored by date and time with the generator or site name, duration and highest load.",
  points: ["Save a PDF Report", "Export Data to Excel", "Email a Report", "Find Past Tests in One List"],
  image: "reports",
  width: 1313,
  height: 821,
  alt: "Reports screen listing past tests with PDF, Excel and email buttons",
};

const UNITS: Feature = {
  title: "Units Screen",
  text: "Every load bank is shown on one screen with its manufacturer, rating, load and condition.",
  points: [
    "Total Load Across All Units",
    "Load and Status of Each Unit",
    "Fan and Temperature Status",
    "400 kW Shared by Four Units at 100 kW Each (Shown)",
  ],
  image: "units",
  width: 2165,
  height: 1355,
  alt: "Units screen with four load banks from different manufacturers sharing 400 kW",
};

const LOGGING = [
  ["Normal Operation", "Readings every minute, and at the start and end of each load step"],
  ["Fault or Warning", "All available data captured to help identify the cause"],
  ["Several Load Banks", "Combined load of all units running together"],
  ["Storage", "On the Windows PC, laptop or tablet running the software"],
];

const GENERATOR_TESTS = [
  ["Annual Test (NFPA 110)", "50% for 30 minutes, then 75% for 60 minutes", "Sustained load capability"],
  ["Monthly Test", "At least 30% of rated load for 30 minutes", "Readiness for service"],
  ["Full Load Test", "Ramp to 100% and hold", "Nameplate capacity"],
  ["Custom Generator Test", "Your own steps, including block loads", "Operation at each load step"],
];

const DATA_CENTER_TESTS = [
  ["UPS Battery Run Time", "Constant load until battery cut-off", "Actual backup time"],
  ["Data Hall Heat Load", "Simulated IT load applied in stages", "Cooling capacity"],
  ["Integrated Systems (IST)", "Load held through utility failure, transfer and restore", "The complete power chain"],
  ["PDU Load Test", "Load applied at each power distribution unit", "Circuits and breakers"],
  ["PDU Switching Test", "Load held as PDUs transfer between A and B", "Uninterrupted rack power"],
  ["Custom Data Center Test", "Your own steps and times, on one or more units", "Site-specific requirements"],
];

/** [how load is applied, explanation, example, LB-01, LB-02, LB-03, LB-04] */
const DISTRIBUTION = [
  ["Shared", "Total kW is divided equally between units.", "400 kW total", "100", "100", "100", "100"],
  ["Shared, With One Unit at Its Rating", "That unit stops at its rating. Others take the rest.", "700 kW total", "100", "200", "200", "200"],
  ["In Sequence", "Units are loaded in order of IP address.", "400 kW total", "100", "300", "0", "0"],
  ["Individual", "Each load bank is given its own load.", "Set per unit", "50", "150", "300", "600"],
  ["Specific Units", "Only the selected load banks are loaded.", "250 kW each", "0", "250", "0", "250"],
];

const STOPPING: [string, string][] = [
  ["Emergency Stop on Screen", "Sends a stop command to connected units whose register data includes one."],
  ["Remove All Load", "Sends the command to drop the applied load from the Home screen."],
  ["Emergency Stop on Each Unit", "Remains the primary emergency stop. The on-screen button does not replace it."],
];

const SPECS: [string, string][] = [
  ["Software Platform", "LabVIEW-based"],
  ["Operating System", "Windows only, on a PC, laptop or tablet with an Ethernet port"],
  ["Compatible Load Banks", "Different manufacturers, based on available communication and register data"],
  ["Communication", "Modbus over an Ethernet network"],
  ["Other Protocols", "RS-485 and others through a TestWatt interface kit (additional cost)"],
  ["Interface Kit Power", "120 VAC from an external supply"],
  ["Number of Units", "Up to 250 load banks"],
  ["Load Distribution", "Shared, in sequence, individual or specific units"],
  ["Test Programs", "Generator, data center and custom tests"],
  ["Load Profiles", "Up to 10 per test, in seconds, minutes or hours, with repeat cycles"],
  ["Readings", "Voltage, current, power, frequency, power factor and phase balance, where data is available"],
  ["Data Logging", "Every minute, and at the start and end of each load step. Combined load for several units"],
  ["Fault or Warning", "All available data captured to help identify the cause"],
  ["Data Storage", "On the Windows PC, laptop or tablet"],
  ["Reports", "PDF report, Excel export and email"],
];

const SCOPE = [
  {
    title: "Included in the Price",
    items: [
      "LabVIEW-Based Control Software",
      "Software Development Files",
      "Setup of Each Load Bank",
      "Functional Check of Available Commands and Readings",
      "Operator and Software Engineer Training",
      "Software Support if Required",
    ],
  },
  {
    title: "At Additional Cost",
    items: ["Interface Kit for Load Banks With RS-485 or a Different Communication Protocol"],
  },
  {
    title: "Provided by the Customer",
    items: [
      "Load Banks and Their Controls",
      "Modbus Register Data",
      "Windows PC, Laptop or Tablet",
      "Network Equipment and Cables",
      "120 VAC Supply for the Kit",
    ],
  },
];

const OWNERSHIP: [string, string][] = [
  ["Full File Access", "You receive all files created for the development of your software."],
  ["Customer Property", "The software and its files remain the property of your company."],
  ["Engineer Training", "Your software engineers are trained, with support if required."],
];

const APPROACH = [
  ["Available Commands", "The software uses the commands in each load bank’s register data."],
  ["Missing Commands", "If a command is not provided, TestWatt will look for a suitable alternative and discuss it with you."],
  ["Safety Comes First", "Load bank safety circuits are not bypassed or compromised to add a function. If there is no safe way to provide it, that function will not be offered for that unit."],
  ["Functional Check", "Available commands and readings are checked with you before handover."],
];

const GOOD_TO_KNOW = [
  "Readings are as accurate as the data supplied by each load bank and its meters.",
  "Each load bank remains protected by its own controls, emergency stop and safety circuits, and is operated by trained personnel following the manufacturer’s instructions.",
  "Test programs are adjustable. Please confirm the test requirements that apply to your site.",
  "Final scope, functions, ownership, support period and terms are confirmed in the TestWatt quotation.",
];

const QUOTE_INFO: [string, string][] = [
  ["Load Banks", "Make, model, rating and number of units."],
  ["Controls", "Type of controller or display on each unit, and Modbus register data."],
  ["Testing", "The tests and reports your team needs."],
];

/** Text table; the first cell of each row is its heading. Scrolls sideways on narrow screens. */
function Table({ label, head, rows }: { label: string; head?: string[]; rows: string[][] }) {
  return (
    <div className="ds-table-wrap">
      <table className="ds-table ds-table--text" aria-label={label}>
        {head && (
          <thead>
            <tr>
              {head.map((cell) => (
                <th key={cell} scope="col">
                  {cell}
                </th>
              ))}
            </tr>
          </thead>
        )}
        <tbody>
          {rows.map(([first, ...rest]) => (
            <tr key={first}>
              <th scope="row">{first}</th>
              {rest.map((cell, index) => (
                <td key={index}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Screenshot beside its description. */
function FeatureRow({ feature }: { feature: Feature }) {
  return (
    <div className="ds-row ds-row--media">
      <Image
        src={`${IMG}/${feature.image}.webp`}
        width={feature.width}
        height={feature.height}
        alt={feature.alt}
        sizes="(max-width: 900px) 92vw, 600px"
        quality={85}
        className="ds-shot"
      />
      <div>
        <h3 className="ds-subheading">{feature.title}</h3>
        <p>{feature.text}</p>
        <Checks items={feature.points} />
      </div>
    </div>
  );
}

export default function SoftwareDatasheet() {
  return (
    <section className="section ds" aria-labelledby="software-heading">
      <div className="container">
        <SectionHeading
          as="h1"
          kicker="Software brochure • LabVIEW-based load bank control"
          heading={<span id="software-heading">One Platform for Your Load Bank Fleet</span>}
          body="Control load banks from different manufacturers on a single platform. The LabVIEW-based software runs on a Windows PC, laptop or tablet and communicates with each load bank through its Modbus registers."
          className="section-heading--mb"
        />
        <figure className="ds-hero-shot">
          <Image
            src={`${IMG}/units.webp`}
            width={UNITS.width}
            height={UNITS.height}
            alt={UNITS.alt}
            sizes="(max-width: 1240px) 92vw, 1200px"
            quality={85}
            className="ds-shot"
            preload
          />
          <figcaption>
            Units screen with load banks from four manufacturers. Example values. Screens are preliminary and subject to
            change.
          </figcaption>
        </figure>
        <Cards items={HIGHLIGHTS} columns={3} />

        <h2 className="ds-heading">Bring a Mixed Fleet Onto a Single Platform</h2>
        <p className="ds-intro">
          Each manufacturer normally supplies its own screens and software. TestWatt software brings the fleet together
          under one operator interface.
        </p>
        <h3 className="ds-subheading">How It Connects</h3>
        <Image
          src={`${IMG}/connections.webp`}
          width={2165}
          height={815}
          alt="A Windows device running TestWatt software connects over Ethernet and Modbus to load banks from manufacturers A, B and C, and through an interface kit to manufacturer D"
          sizes="(max-width: 1240px) 92vw, 1000px"
          quality={85}
          className="ds-shot ds-diagram"
        />
        <p className="ds-callout">
          <strong>Load Banks Without Ethernet:</strong> For units with RS-485 or a different communication protocol,
          TestWatt will supply an interface kit at additional cost. The kit requires 120 VAC from an external supply.
        </p>
        <h3 className="ds-subheading">What Changes for Your Operators</h3>
        <Table
          label="What changes for your operators"
          head={["Task", "Separate Manufacturer Systems", "With TestWatt Software"]}
          rows={CHANGES}
        />
        <div className="ds-row">
          <div>
            <h3 className="ds-subheading">What You Keep</h3>
            <Checks items={KEEP} />
          </div>
          <div>
            <h3 className="ds-subheading">What TestWatt Supplies</h3>
            <Checks items={SUPPLIES} />
          </div>
        </div>

        <h2 className="ds-heading">Integration Through Modbus Register Data</h2>
        <p className="ds-intro">
          A register map lists the commands a load bank accepts and the readings it provides. The customer obtains this
          data from each manufacturer and provides it to TestWatt to set up the software.
        </p>
        <h3 className="ds-subheading">How the Software Uses Register Data</h3>
        <Table
          label="How the software uses register data"
          head={["Register Type", "Typical Data", "Used in the Software For"]}
          rows={REGISTERS}
        />
        <h3 className="ds-subheading">From Register Data to Operation</h3>
        <Cards items={SETUP_STEPS} columns={4} />
        <h3 className="ds-subheading">Who Provides What</h3>
        <Table label="Who provides what" rows={ROLES} />
        <p className="ds-callout">
          <strong>Available Functions:</strong> The controls, readings and alarms available for each load bank depend on
          its installed controls and the register data provided by its manufacturer.
        </p>
        <p className="ds-intro">
          <strong>Adding Load Banks Later:</strong> New units can be added to the same platform once their register data
          is reviewed.
        </p>

        <h2 className="ds-heading">Control the Load and Automate the Test</h2>
        <p className="ds-intro">
          Two screens cover daily operation: Home for direct control, and Run a Test for automatic sequences.
        </p>
        <FeatureRow feature={HOME} />
        <Cards items={HOME_CONTROLS} columns={3} />
        <FeatureRow feature={RUN_A_TEST} />
        <Cards items={TEST_STEPS} columns={4} />

        <h2 className="ds-heading">Record the Test and Report the Result</h2>
        <p className="ds-intro">
          Available readings are saved every minute, and at the start and end of each load step. If a fault or warning
          occurs, all available data is captured to help identify the cause.
        </p>
        <FeatureRow feature={TESTING_DATA} />
        <FeatureRow feature={REPORTS} />
        <h3 className="ds-subheading">Data Logging and Storage</h3>
        <Table label="Data logging and storage" rows={LOGGING} />

        <h2 className="ds-heading">Generator and Data Center Test Programs</h2>
        <p className="ds-intro">
          The same test programs are used across the whole fleet. Load, duration (seconds to hours) and repeat cycles can
          be adjusted for each site.
        </p>
        <h3 className="ds-subheading">Generator Testing</h3>
        <p className="ds-intro">
          Load testing helps confirm that a standby generator can deliver rated power when required, and helps prevent
          wet stacking in lightly loaded diesel engines.
        </p>
        <Table label="Generator tests" head={["Test", "Load Profile", "What It Helps Verify"]} rows={GENERATOR_TESTS} />
        <p className="ds-intro">
          <strong>Ideal For:</strong> Hospitals, Commercial Buildings, Telecom Sites, Generator Rental Fleets and Service
          Companies
        </p>
        <h3 className="ds-subheading">Data Center Testing</h3>
        <p className="ds-intro">
          Power and cooling systems must be verified at design load before IT equipment is installed. The software applies
          a controlled resistive load in place of the IT load.
        </p>
        <Table label="Data center tests" head={["Test", "Load Profile", "What It Helps Verify"]} rows={DATA_CENTER_TESTS} />
        <p className="ds-intro">
          <strong>Ideal For:</strong> Rental Companies, Data Center Commissioning and Data Center Construction Companies
        </p>

        <h2 className="ds-heading">Four Ways to Apply Load Across Your Fleet</h2>
        <p className="ds-intro">
          Run load banks from different manufacturers as a single larger load bank, or give each unit its own load.
        </p>
        <div className="ds-table-wrap ds-table-wrap--note">
          <table className="ds-table ds-table--text" aria-label="How load is applied">
            <thead>
              <tr>
                {["How Load Is Applied", "Example", "LB-01", "LB-02", "LB-03", "LB-04"].map((cell) => (
                  <th key={cell} scope="col">
                    {cell}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {DISTRIBUTION.map(([title, text, ...cells]) => (
                <tr key={title}>
                  <th scope="row">
                    {title}
                    <span className="ds-table__hint">{text}</span>
                  </th>
                  {cells.map((cell, index) => (
                    <td key={index}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="ds-note">
          Load on each unit in kW. Example ratings: LB-01 100 kW, LB-02 300 kW, LB-03 600 kW and LB-04 1,200 kW, each
          from a different manufacturer.
        </p>
        <FeatureRow feature={UNITS} />
        <h3 className="ds-subheading">Stopping the Load</h3>
        <Cards items={STOPPING} columns={3} />

        <h2 className="ds-heading">Specifications and Scope of Supply</h2>
        <table className="ds-spec ds-spec--full" aria-label="Software specifications">
          <tbody>
            {SPECS.map(([label, value]) => (
              <tr key={label}>
                <th scope="row">{label}</th>
                <td>{value}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="ds-row ds-row--3">
          {SCOPE.map((group) => (
            <div key={group.title}>
              <h3 className="ds-subheading">{group.title}</h3>
              <Checks items={group.items} />
            </div>
          ))}
        </div>

        <h2 className="ds-heading">Working Together on Your Integration</h2>
        <p className="ds-intro">
          Every fleet is different. TestWatt reviews each load bank with you and agrees what the software will do before
          setup begins.
        </p>
        <h3 className="ds-subheading">The Software Is Yours</h3>
        <p className="ds-intro">You are buying the software itself, not only paying for its development.</p>
        <Cards items={OWNERSHIP} columns={3} />
        <h3 className="ds-subheading">Our Approach</h3>
        <Table label="Our approach" rows={APPROACH} />
        <h3 className="ds-subheading">Good to Know</h3>
        <Checks items={GOOD_TO_KNOW} />
        <h3 className="ds-subheading">Information Needed for a Quote</h3>
        <Cards items={QUOTE_INFO} columns={3} />
      </div>
    </section>
  );
}
