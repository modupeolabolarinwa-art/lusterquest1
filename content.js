// Text from the "Website text" doc. Edit wording here.
const SERVICES = [
 {
  "name": "Business Transformation",
  "lead": "Make the organisation work better.",
  "text": "When growth outpaces structure, good people end up working around broken processes. We help you set a clear direction and build the organisation that can deliver it.",
  "items": [
   [
    "Strategy and operating model",
    "where you are going and how you are set up to get there"
   ],
   [
    "Process improvement",
    "simpler, faster ways of working"
   ],
   [
    "Policies",
    "clear rules that people can understand and follow"
   ],
   [
    "Digital adoption and dashboards",
    "the right numbers, in front of the right people"
   ],
   [
    "Project office (PMO) set-up",
    "one place to plan, track and report on change"
   ],
   [
    "Delivery assurance",
    "independent checks that keep programmes on course, run with PRINCE2 governance"
   ]
  ]
 },
 {
  "name": "Change Management",
  "lead": "Bring your people with you.",
  "text": "A new system only works when people use it. We plan for the human side from day one, so change is understood, adopted and kept.",
  "items": [
   [
    "Culture",
    "what it is today, what it needs to be and how to close the gap"
   ],
   [
    "Readiness",
    "who is affected, how much and what they will need"
   ],
   [
    "Communication",
    "honest messages, at the right time, from the right people"
   ],
   [
    "Training and leadership support",
    "the skills and confidence to lead the new way"
   ]
  ]
 },
 {
  "name": "Sustainability and ESG",
  "lead": "Do right, and be able to show it.",
  "text": "Customers, investors and regulators increasingly ask for proof. We help you gather it, act on it and explain it clearly.",
  "items": [
   [
    "Sustainability strategy and implementation",
    "a plan that fits your business, and the support to carry it out"
   ],
   [
    "ESG strategy and materiality",
    "the issues that matter most, how they affect you and how you affect them"
   ],
   [
    "Carbon and climate",
    "Scope 1, 2 and 3 inventories, reduction plans and target-setting"
   ],
   [
    "Sustainability reporting",
    "data readiness reviews, GRI reports, CDP questionnaires and preparation for IFRS S1 and S2"
   ],
   [
    "Waste, water and the circular economy",
    "use less, lose less and recover more"
   ],
   [
    "Corporate governance and responsible business",
    "policy development and board briefings"
   ]
  ]
 },
 {
  "name": "Social Impact and Philanthropy",
  "lead": "Turn good intentions into measurable results.",
  "text": "Giving does more when there is a strategy behind it. We help companies, foundations and families design programmes that communities value.",
  "items": [
   [
    "CSR and giving strategy",
    "what to support, why and with whom, including partner selection"
   ],
   [
    "Programme and grant design",
    "from the idea to a plan that works on the ground"
   ],
   [
    "Community engagement",
    "stakeholder mapping, needs assessments, consultations and ways to raise and resolve concerns"
   ],
   [
    "Community investment",
    "long-term support that communities help to shape, and that earns their trust"
   ],
   [
    "Monitoring and evaluation",
    "theories of change, indicators, data-collection tools, baseline and endline studies"
   ],
   [
    "Impact measurement and learning",
    "independent evaluations, learning reviews and impact reports"
   ]
  ]
 }
];

const LAGOS = [
 {
  "name": "Waste and plastic",
  "tags": [
   "Carbon",
   "Pollution"
  ],
  "text": "Bottles, sachets, nylon bags and takeaway packs leave your premises every day. In Lagos, about 43% of waste is organic and 23% is plastic. Food waste buried without air releases methane. Plastic that is burned releases carbon dioxide and toxic smoke. Plastic left in a drain helps to cause the next flood.",
  "look": "single-use plastics, packaging, food waste, paper, open bins, burning, sorting, dumping, recycling and composting."
 },
 {
  "name": "Power and generators",
  "tags": [
   "Carbon",
   "Pollution"
  ],
  "text": "Few businesses here rely on the grid alone. Diesel, petrol, gas, solar and batteries often work side by side, and each has a different footprint.",
  "look": "generator fuel and running hours, grid electricity, solar, battery storage and fuel used by machinery."
 },
 {
  "name": "Traffic and transport",
  "tags": [
   "Carbon",
   "Pollution"
  ],
  "text": "A company with 100 people crossing Lagos every day has a footprint that begins long before the office opens. Deliveries, trucks and imported goods add to it.",
  "look": "staff commuting, company vehicles, staff buses, delivery motorcycles, trucks, flights, ride-hailing, imports and raw materials."
 },
 {
  "name": "Water, boreholes and sewage",
  "tags": [
   "Carbon",
   "Pollution"
  ],
  "text": "Many businesses supply their own water through boreholes and tankers, and manage their own septic tanks. Pumping uses energy. Poorly managed wastewater can release methane and contaminate the water others depend on.",
  "look": "borehole and tanker water, public supply, use per person, leaks, septic tanks, sewage and industrial wastewater."
 },
 {
  "name": "Cooling and refrigerant gas",
  "tags": [
   "Carbon"
  ],
  "text": "This is one of the most overlooked sources. One kilogram of leaked R-410A, a common air-conditioning gas, warms the planet as much as 1.9 tonnes of carbon dioxide.",
  "look": "air conditioners, refrigerators, freezers and cold rooms, the gas inside them, and every top-up, leak and recovery."
 },
 {
  "name": "Food and farming",
  "tags": [
   "Carbon",
   "Pollution"
  ],
  "text": "When food spoils, everything used to grow, chill and move it is wasted too. Burning crop residue adds smoke and emissions.",
  "look": "spoilage, expired and unsold food, crop residue, fertiliser, livestock, cold storage, food packaging and suppliers."
 },
 {
  "name": "Buildings and land",
  "tags": [
   "Carbon",
   "Nature"
  ],
  "text": "Cement and steel take a great deal of energy to make. Clearing land releases stored carbon and removes the trees and soil that absorb heat and rain.",
  "look": "cement, concrete, steel, glass, aluminium, building waste, land clearing, tree removal, green space, energy efficiency, rainwater harvesting and flood resilience."
 },
 {
  "name": "Electronic and hazardous waste",
  "tags": [
   "Pollution",
   "People"
  ],
  "text": "Old phones, inverter batteries and used engine oil contain materials that harm people, soil and water when handled badly.",
  "look": "computers, printers, phones, batteries, used oil, chemical containers, paint, solvents, medical waste, bulbs and tyres, from storage to final disposal."
 },
 {
  "name": "The air we breathe",
  "tags": [
   "Pollution",
   "People"
  ],
  "text": "Generator smoke, traffic, dust and burning waste affect your staff and neighbours long before they affect a report.",
  "look": "fine particles (PM2.5 and PM10), generator smoke, burning, industrial emissions, exhaust, construction dust, chemical fumes and noise."
 },
 {
  "name": "Drains and flooding",
  "tags": [
   "Pollution",
   "Risk"
  ],
  "text": "When drains are blocked, the rain has nowhere to go. Shops close, stock is lost and staff cannot get to work.",
  "look": "waste in drains, blocked channels, wastewater, rainwater harvesting and flood plans."
 },
 {
  "name": "Trees, wetlands and wildlife",
  "tags": [
   "Nature"
  ],
  "text": "Green spaces and wetlands cool the city and hold back floodwater. Once they are built over, that protection is hard to replace.",
  "look": "tree removal, lost green space, wetland damage, habitats, landscaping and tree planting."
 },
 {
  "name": "Lagoons and waterways",
  "tags": [
   "Pollution",
   "Nature"
  ],
  "text": "What a business releases can travel through a drain to the lagoon, and into someone’s food or livelihood.",
  "look": "discharge, chemical contamination, oil spills, wastewater treatment and unsafe disposal."
 },
 {
  "name": "The people who handle our waste",
  "tags": [
   "People"
  ],
  "text": "Informal collectors recover much of what others throw away, often without gloves, masks or fair pay.",
  "look": "who collects your waste, how safely they work, how they are treated and whether recovered materials can be traced."
 }
];

/* Paste the real shop addresses between the quotes */
const BOOK = { selar: 'https://selar.com/ot1696i17q', amazon: '', parts: [
  ['Strategy and Business Analysis', 'SWOT, PESTLE, Five Forces, BCG, Blue Ocean', '1 to 15', '#2bb3ae'], ['Transformation and Change', 'Kotter, ADKAR, Bridges, RACI, DACI', '16 to 30', '#e8a33d'], ['Business Process Improvement', 'Lean, Six Sigma, DMAIC, 5 Whys, Pareto', '31 to 50', '#e0566a'], ['Operational Excellence', 'OKRs, Balanced Scorecard, KPI Tree, Hoshin Kanri', '51 to 60', '#7fd1cf'],
  ['Programme and Project Management', 'PRINCE2, Agile, Scrum, Critical Path, EVM', '61 to 70', '#a88bd0'], ['Operating Model and Org Design', 'Target Operating Model, Galbraith Star, RAPID', '71 to 80', '#5fa8d3'], ['Digital Transformation and Technology', 'Digital maturity, TOGAF, DevOps, Design Thinking', '81 to 90', '#7cc35a'], ['Risk, Governance and Controls', 'COSO, ISO 31000, Three Lines, FMEA, Heat Map', '91 to 100', '#f2c9a0']] };
