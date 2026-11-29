export const solutions = [
  {
    id: "procurement",
    index: "01",
    title: "Electric Vehicle Procurement",
    pageTitle: "Electric Vehicle Procurement & Supply",
    heading: "Access to the Next Generation of Vehicles.",
    summary:
      "Access to electric SUVs, pickup trucks and sedans sourced through international manufacturer and supplier relationships.",
    lede: "We focus on facilitating access to modern electric vehicles through international manufacturer and supplier engagement.",
    paragraphs: [
      "Our vehicle sourcing interests include electric SUVs, pickup trucks and sedans for individual, commercial, corporate and institutional applications.",
      "We consider important procurement factors such as vehicle specifications, intended use, manufacturer support, compatibility, warranty provisions, import requirements and long-term operating considerations.",
      "Our objective is to help prospective buyers identify vehicles that align with their operational and commercial requirements. Specifications, prices, warranty terms and delivery commitments are published only when they come from manufacturer documentation.",
    ],
    points: ["Electric SUVs.", "Electric pickup trucks.", "Electric sedans."],
    image: "/images/street-charge.jpg",
    imageAlt: "The rear of a dark electric car connected to a charger on a city street.",
  },
  {
    id: "fleets",
    index: "02",
    title: "Fleet Electrification",
    pageTitle: "Government & Corporate Fleet Electrification",
    heading: "Helping Organisations Explore a Smarter Fleet Future.",
    summary:
      "Supporting government institutions, businesses and organisations in evaluating and transitioning suitable vehicle fleets to electric mobility.",
    lede: "For government institutions and businesses, transitioning to electric mobility requires careful planning.",
    paragraphs: [
      "Clover Green Power is interested in supporting organisations as they evaluate the suitability of electric vehicles for their operational requirements.",
      "We believe successful fleet electrification should be practical, properly assessed and aligned with the operational realities of each organisation.",
    ],
    points: [
      "Existing fleet requirements.",
      "Vehicle selection and suitability.",
      "Daily travel patterns and operating distances.",
      "Charging availability.",
      "Procurement and import considerations.",
      "Maintenance and spare-parts arrangements.",
      "Total cost of ownership.",
      "Long-term fleet support.",
    ],
  },
  {
    id: "maintenance",
    index: "03",
    title: "Maintenance & Technical Support",
    pageTitle: "Maintenance & Technical Support",
    heading: "Supporting Vehicles Beyond the Point of Purchase.",
    summary:
      "Developing maintenance partnerships and after-sales support arrangements to promote vehicle reliability and long-term operational value.",
    lede: "Reliable after-sales support is an essential part of electric-vehicle adoption.",
    paragraphs: [
      "Clover Green Power is developing its approach to maintenance partnerships and technical support arrangements that can help address the long-term needs of electric-vehicle owners and fleet operators.",
      "Our long-term ambition includes contributing to the development of accessible EV maintenance and support infrastructure in Nigeria. The company is not presenting an operational service centre.",
    ],
    points: [
      "Routine vehicle maintenance coordination.",
      "Manufacturer-approved technical support arrangements where available.",
      "Diagnostic and repair support partnerships.",
      "Spare-parts sourcing.",
      "Technical documentation and service coordination.",
      "Development of local service capabilities.",
    ],
    image: "/images/plug.jpg",
    imageAlt: "A hand inserting a charging connector into a white electric vehicle.",
  },
  {
    id: "charging",
    index: "04",
    title: "Charging Infrastructure",
    pageTitle: "Charging Infrastructure",
    heading: "Building the Foundation for Electric Mobility.",
    summary:
      "Exploring charging solutions, infrastructure partnerships and deployment opportunities that support the growing adoption of electric vehicles.",
    lede: "The availability of suitable charging infrastructure is fundamental to the successful adoption of electric vehicles.",
    paragraphs: [
      "Clover Green Power is exploring opportunities to participate in the development and deployment of EV charging solutions through technology providers, infrastructure partners and relevant institutions.",
      "Our approach recognises that charging solutions must be designed around actual vehicle usage, available electricity supply and operational requirements. The company is not presenting an operational charging station of its own.",
    ],
    points: [
      "Charging equipment sourcing.",
      "Charging-site assessment.",
      "Commercial charging infrastructure.",
      "Institutional charging facilities.",
      "Fleet charging solutions.",
      "Infrastructure partnerships.",
      "Charging infrastructure planning and coordination.",
    ],
    image: "/images/charging.jpg",
    imageAlt: "Close view of an electric-vehicle charge port with a connector seated in it.",
  },
  {
    id: "parts",
    index: "05",
    title: "Spare Parts & Supply Chain",
    pageTitle: "Spare Parts & Automotive Supply Chain",
    heading: "Reliable Support for Long-Term Vehicle Operations.",
    summary:
      "Facilitating access to compatible vehicle components, spare parts and international automotive supply networks.",
    lede: "The availability of compatible spare parts and dependable supply channels is essential to vehicle reliability.",
    paragraphs: [
      "We are interested in developing relationships with international automotive suppliers and manufacturers to facilitate access to appropriate vehicle components and technical resources.",
      "Our long-term objective is to contribute to a more dependable supply chain that supports electric-vehicle ownership and fleet operations in Nigeria.",
    ],
    points: [
      "Compatible vehicle components.",
      "Relationships with international automotive suppliers.",
      "Supply channels that can be planned with the vehicle.",
    ],
  },
  {
    id: "partnerships",
    index: "06",
    title: "Strategic Partnerships",
    pageTitle: "Strategic Partnerships",
    heading: "Progress Through Collaboration.",
    summary:
      "Building relationships with manufacturers, technology providers, infrastructure developers and institutional stakeholders.",
    lede: "Electric mobility is an interconnected industry involving vehicle manufacturers, battery technology providers, charging companies, energy businesses, service providers and institutional stakeholders.",
    paragraphs: [
      "Clover Green Power welcomes opportunities to engage with organisations that share an interest in developing the electric-mobility market.",
      "We are particularly interested in commercial arrangements that connect international automotive capabilities with local market opportunities. A relationship is described as a partnership only when it exists in writing.",
    ],
    points: [
      "Vehicle manufacturers.",
      "Technology and charging providers.",
      "Infrastructure developers.",
      "Institutional stakeholders.",
    ],
  },
] as const;

export type Solution = (typeof solutions)[number];
