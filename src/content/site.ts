export const company = {
  name: "Clover Green Power",
  statement: "Connecting Global Electric Mobility Technology to Local Economic Development.",
  location: "Nigeria",
  email: "ir@clovergreenpower.com",
  summary:
    "We are an emerging electric-mobility solutions company focused on vehicle procurement, fleet electrification, technical support and infrastructure opportunities across Nigeria.",
};

export const nav = [
  { href: "/about", label: "About" },
  { href: "/solutions", label: "Solutions" },
  { href: "/vehicles", label: "Vehicles" },
  { href: "/partnerships", label: "Partnerships" },
  { href: "/government", label: "Government" },
] as const;

export const footerPages = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/solutions", label: "Our Solutions" },
  { href: "/vehicles", label: "Vehicles" },
  { href: "/partnerships", label: "Partnerships" },
  { href: "/government", label: "Government & Institutional Solutions" },
  { href: "/contact", label: "Contact Us" },
] as const;

export const values = [
  {
    name: "Innovation",
    text: "We embrace emerging technologies and explore new approaches to transportation and energy solutions.",
  },
  {
    name: "Integrity",
    text: "We believe in transparent communication, responsible commercial engagement and realistic commitments.",
  },
  {
    name: "Sustainability",
    text: "We support the development and adoption of transportation solutions that contribute to a more sustainable future.",
  },
  {
    name: "Excellence",
    text: "We pursue high standards in supplier engagement, procurement coordination, customer service and technical support.",
  },
  {
    name: "Collaboration",
    text: "We recognise that meaningful progress requires strong relationships between international partners and local stakeholders.",
  },
  {
    name: "Long-Term Thinking",
    text: "We focus on solutions that create lasting value rather than short-term transactions.",
  },
] as const;

export const approach = [
  {
    name: "Understand the need",
    text: "Identify the transportation, operational or infrastructure requirements of each prospective client.",
  },
  {
    name: "Identify suitable solutions",
    text: "Explore appropriate vehicles, suppliers, technologies and commercial arrangements.",
  },
  {
    name: "Coordinate implementation",
    text: "Work towards practical procurement, delivery and deployment arrangements.",
  },
  {
    name: "Support long-term operations",
    text: "Consider maintenance, spare parts, technical support and infrastructure requirements.",
  },
] as const;

export const audiences = [
  "State and federal institutions",
  "Ministries, departments and agencies",
  "Public-sector fleet operators",
  "Businesses and organisations",
] as const;

/**
 * Named manufacturers the company may approach. Do not render these as partners,
 * distributors or signed agreements.
 */
export const engagementTargets = [
  { name: "BYD", note: "Passenger and commercial electric vehicles." },
  { name: "Geely", note: "Passenger electric vehicles." },
  { name: "Geely Riddara", note: "Electric pickup trucks." },
  { name: "Great Wall Motor", note: "SUVs and pickup trucks." },
  { name: "SAIC Motor", note: "Passenger and commercial vehicles." },
] as const;

export const partnershipOpportunities = [
  {
    name: "Vehicle Manufacturers",
    text: "Explore opportunities to introduce suitable electric-vehicle models to the Nigerian market.",
  },
  {
    name: "Automotive Suppliers",
    text: "Develop supply relationships for vehicle components, spare parts and related automotive products.",
  },
  {
    name: "Technology Providers",
    text: "Explore technical collaboration around electric mobility, charging systems and associated technologies.",
  },
  {
    name: "Infrastructure Developers",
    text: "Identify opportunities to support the development of charging facilities and related infrastructure.",
  },
  {
    name: "Government & Institutional Stakeholders",
    text: "Explore structured procurement and institutional electric-mobility programmes.",
  },
] as const;

export const manufacturerInterests = [
  "Electric-vehicle procurement.",
  "Manufacturer and supplier engagement.",
  "Commercial vehicle sourcing.",
  "Spare-parts supply.",
  "Technical cooperation.",
  "After-sales support arrangements.",
  "Charging and infrastructure partnerships.",
] as const;
