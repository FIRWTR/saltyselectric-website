export interface City {
  name: string;
  slug: string;
  description: string;
  county: string;
  population?: string;
}

export const cities: City[] = [
  {
    name: "Battle Ground",
    slug: "battle-ground",
    description:
      "Salty's Electric is based in Battle Ground, WA and proudly serves this growing community with top-quality residential, commercial, and industrial electrical services.",
    county: "Clark County",
    population: "22,000+",
  },
  {
    name: "Vancouver",
    slug: "vancouver",
    description:
      "Serving Vancouver, WA — the second-largest city in Washington — with professional electrical services for homes, businesses, and industrial facilities.",
    county: "Clark County",
    population: "190,000+",
  },
  {
    name: "Ridgefield",
    slug: "ridgefield",
    description:
      "Providing reliable electrical services to Ridgefield's rapidly growing residential and commercial community in Clark County.",
    county: "Clark County",
    population: "10,000+",
  },
  {
    name: "Camas",
    slug: "camas",
    description:
      "Serving Camas, WA with quality electrical work for the community's beautiful homes and thriving businesses along the Columbia River.",
    county: "Clark County",
    population: "23,000+",
  },
  {
    name: "Washougal",
    slug: "washougal",
    description:
      "Delivering professional electrical services to Washougal, WA residents and businesses in the scenic Columbia River Gorge area.",
    county: "Clark County",
    population: "18,000+",
  },
  {
    name: "La Center",
    slug: "la-center",
    description:
      "Providing quality electrical services to the La Center community, including new construction, remodels, and repairs for homes and businesses.",
    county: "Clark County",
    population: "3,000+",
  },
  {
    name: "Woodland",
    slug: "woodland",
    description:
      "Serving Woodland, WA with expert electrical services for the community's residential neighborhoods and commercial businesses along the I-5 corridor.",
    county: "Clark County / Cowlitz County",
    population: "6,000+",
  },
  {
    name: "Brush Prairie",
    slug: "brush-prairie",
    description:
      "Providing electrical services to the Brush Prairie unincorporated community and surrounding rural areas of Clark County.",
    county: "Clark County",
    population: "4,000+",
  },
  {
    name: "Yacolt",
    slug: "yacolt",
    description:
      "Serving Yacolt and the surrounding rural areas of Clark County with dependable residential and agricultural electrical services.",
    county: "Clark County",
    population: "2,000+",
  },
  {
    name: "Clark County",
    slug: "clark-county",
    description:
      "Salty's Electric serves all of Clark County, Washington — from urban Vancouver to rural communities — with licensed, bonded, and insured electrical services.",
    county: "Clark County",
    population: "500,000+",
  },
];

export function getCityBySlug(slug: string): City | undefined {
  return cities.find((c) => c.slug === slug);
}
